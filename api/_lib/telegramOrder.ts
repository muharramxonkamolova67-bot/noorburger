import { MENU_ITEMS } from '../../src/data/menu.ts';
import type { Language, PaymentMethod } from '../../src/types.ts';

export interface IncomingOrderItem {
  id: string;
  quantity: number;
}

export interface IncomingOrderPayload {
  orderNumber?: string;
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: PaymentMethod;
  language?: Language;
  items: IncomingOrderItem[];
}

export interface OrderProcessResult {
  status: number;
  body: {
    ok: boolean;
    telegramSent: boolean;
    configured: boolean;
    orderNumber?: string;
    total?: number;
    error?: string;
  };
}

interface VerifiedOrderItem {
  id: string;
  name: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function formatUzSum(amount: number): string {
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' so‘m';
}

function formatTashkentTime(): string {
  try {
    return new Intl.DateTimeFormat('ru-RU', {
      timeZone: 'Asia/Tashkent',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date());
  } catch {
    return new Date().toISOString().slice(0, 16).replace('T', ' ');
  }
}

export function buildTelegramOrderMessage(params: {
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: PaymentMethod;
  items: VerifiedOrderItem[];
  total: number;
}): string {
  const totalUnits = params.items.reduce((sum, item) => sum + item.quantity, 0);
  const paymentLabel =
    params.paymentMethod === 'cash' ? '💵 Naqd pul' : '💳 Karta orqali';

  const itemsBlock = params.items
    .map(
      (item, index) =>
        `<b>${index + 1}. ${escapeHtml(item.name)}</b>\n` +
        `   └ ${item.quantity} dona × ${formatUzSum(item.unitPrice)} = <b>${formatUzSum(item.lineTotal)}</b>`
    )
    .join('\n');

  return [
    `🍔 <b>YANGI BUYURTMA — NOOR BURGER</b>`,
    `━━━━━━━━━━━━━━━━━━━━━━`,
    `🧾 <b>Buyurtma:</b> <code>${escapeHtml(params.orderNumber)}</code>`,
    `🕒 <b>Vaqt:</b> ${escapeHtml(formatTashkentTime())} (Uychi)`,
    ``,
    `👤 <b>Xaridor:</b> ${escapeHtml(params.customerName)}`,
    `📞 <b>Telefon:</b> <code>${escapeHtml(params.phone)}</code>`,
    `📍 <b>Manzil:</b> ${escapeHtml(params.address)}`,
    `💳 <b>To‘lov:</b> ${paymentLabel}`,
    ``,
    `🛒 <b>SAVATDAGI TAOMLAR:</b>`,
    itemsBlock,
    ``,
    `━━━━━━━━━━━━━━━━━━━━━━`,
    `📦 <b>Jami mahsulot:</b> ${totalUnits} dona`,
    `💰 <b>UMUMIY SUMMA:</b> <b>${formatUzSum(params.total)}</b>`,
  ].join('\n');
}

export async function processTelegramOrder(
  rawPayload: unknown
): Promise<OrderProcessResult> {
  if (!rawPayload || typeof rawPayload !== 'object') {
    return {
      status: 400,
      body: {
        ok: false,
        telegramSent: false,
        configured: false,
        error: 'Invalid order payload.',
      },
    };
  }

  const payload = rawPayload as Partial<IncomingOrderPayload>;
  const customerName =
    typeof payload.customerName === 'string' ? payload.customerName.trim() : '';
  const phone = typeof payload.phone === 'string' ? payload.phone.trim() : '';
  const address =
    typeof payload.address === 'string' ? payload.address.trim() : '';
  const paymentMethod: PaymentMethod =
    payload.paymentMethod === 'card' ? 'card' : 'cash';
  const language: Language =
    payload.language === 'ru' || payload.language === 'en' ? payload.language : 'uz';

  if (customerName.length < 2 || customerName.length > 100) {
    return {
      status: 400,
      body: {
        ok: false,
        telegramSent: false,
        configured: false,
        error: 'Customer name is required.',
      },
    };
  }

  const phoneDigits = phone.replace(/\D/g, '');
  if (phoneDigits.length < 9 || phoneDigits.length > 15) {
    return {
      status: 400,
      body: {
        ok: false,
        telegramSent: false,
        configured: false,
        error: 'Valid phone number is required.',
      },
    };
  }

  if (address.length < 3 || address.length > 300) {
    return {
      status: 400,
      body: {
        ok: false,
        telegramSent: false,
        configured: false,
        error: 'Delivery address is required.',
      },
    };
  }

  if (!Array.isArray(payload.items) || payload.items.length === 0 || payload.items.length > 50) {
    return {
      status: 400,
      body: {
        ok: false,
        telegramSent: false,
        configured: false,
        error: 'Cart items are required.',
      },
    };
  }

  // Verify every item against authoritative menu catalog and compute totals server-side
  const verifiedItems: VerifiedOrderItem[] = [];
  for (const entry of payload.items) {
    if (!entry || typeof entry.id !== 'string' || typeof entry.quantity !== 'number') {
      return {
        status: 400,
        body: {
          ok: false,
          telegramSent: false,
          configured: false,
          error: 'Invalid cart item format.',
        },
      };
    }

    const qty = Math.floor(entry.quantity);
    if (!Number.isFinite(qty) || qty < 1 || qty > 99) {
      return {
        status: 400,
        body: {
          ok: false,
          telegramSent: false,
          configured: false,
          error: 'Invalid item quantity.',
        },
      };
    }

    const menuItem = MENU_ITEMS.find((m) => m.id === entry.id);
    if (!menuItem) {
      return {
        status: 400,
        body: {
          ok: false,
          telegramSent: false,
          configured: false,
          error: 'Unknown menu item.',
        },
      };
    }

    const itemName =
      language === 'uz'
        ? menuItem.name.uz
        : `${menuItem.name.uz} (${menuItem.name[language]})`;

    verifiedItems.push({
      id: menuItem.id,
      name: itemName,
      unitPrice: menuItem.price,
      quantity: qty,
      lineTotal: menuItem.price * qty,
    });
  }

  const total = verifiedItems.reduce((sum, item) => sum + item.lineTotal, 0);
  const rawOrderNum =
    typeof payload.orderNumber === 'string' && /^#?[A-Z0-9-]{3,16}$/i.test(payload.orderNumber.trim())
      ? payload.orderNumber.trim()
      : `#NB-${Math.floor(1000 + Math.random() * 9000)}`;

  const botToken = (process.env.TELEGRAM_BOT_TOKEN ?? '').trim();
  const chatIdsRaw = (process.env.TELEGRAM_CHAT_ID ?? '').trim();
  const chatIds = chatIdsRaw
    .split(',')
    .map((id) => id.trim())
    .filter(Boolean);

  if (!botToken || chatIds.length === 0) {
    return {
      status: 200,
      body: {
        ok: true,
        telegramSent: false,
        configured: false,
        orderNumber: rawOrderNum,
        total,
      },
    };
  }

  const messageText = buildTelegramOrderMessage({
    orderNumber: rawOrderNum,
    customerName,
    phone,
    address,
    paymentMethod,
    items: verifiedItems,
    total,
  });

  const telegramEndpoint = `https://api.telegram.org/bot${encodeURIComponent(botToken)}/sendMessage`;

  try {
    const results = await Promise.all(
      chatIds.map(async (chatId) => {
        const res = await fetch(telegramEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text: messageText,
            parse_mode: 'HTML',
            disable_web_page_preview: true,
          }),
        });
        return res.ok;
      })
    );

    const anySucceeded = results.some(Boolean);
    if (!anySucceeded) {
      return {
        status: 502,
        body: {
          ok: false,
          telegramSent: false,
          configured: true,
          orderNumber: rawOrderNum,
          total,
          error: 'Telegram API rejected the message. Please check TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID.',
        },
      };
    }

    return {
      status: 200,
      body: {
        ok: true,
        telegramSent: true,
        configured: true,
        orderNumber: rawOrderNum,
        total,
      },
    };
  } catch {
    return {
      status: 502,
      body: {
        ok: false,
        telegramSent: false,
        configured: true,
        orderNumber: rawOrderNum,
        total,
        error: 'Failed to reach Telegram Bot API.',
      },
    };
  }
}
