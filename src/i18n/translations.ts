import { Language } from '../types';

export interface TranslationSchema {
  brandName: string;
  currency: string;
  nav: {
    menu: string;
    promos: string;
    contact: string;
    cart: string;
    login: string;
    logout: string;
  };
  auth: {
    welcomeTitle: string;
    welcomeSubtitle: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    submitButton: string;
    nameError: string;
    phoneError: string;
    heroCaption: string;
    heroSubcaption: string;
    benefits: [string, string, string];
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    deliveryTime: string;
    freshPromise: string;
    ratingLabel: string;
  };
  banners: {
    sectionTitle: string;
    sectionSubtitle: string;
  };
  menu: {
    sectionTitle: string;
    sectionSubtitle: string;
    searchPlaceholder: string;
    clearSearch: string;
    categories: {
      all: string;
      burgers: string;
      pizzas: string;
      lavash: string;
      hotdogs: string;
      snacks: string;
      sets: string;
      drinks: string;
    };
    addToCart: string;
    inCart: string;
    emptyTitle: string;
    emptySubtitle: string;
    resetFilters: string;
  };
  cart: {
    title: string;
    emptyTitle: string;
    emptySubtitle: string;
    browseMenu: string;
    itemTotal: string;
    totalLabel: string;
    checkoutButton: string;
    removeItem: string;
    itemsCountLabel: string;
  };
  checkout: {
    title: string;
    subtitle: string;
    nameLabel: string;
    phoneLabel: string;
    addressLabel: string;
    addressPlaceholder: string;
    orderSummaryTitle: string;
    paymentTitle: string;
    cashOption: string;
    cashDesc: string;
    cardOption: string;
    cardDesc: string;
    cardNumberLabel: string;
    cardExpiryLabel: string;
    cardCvvLabel: string;
    demoNote: string;
    totalPayable: string;
    confirmOrder: string;
    submittingOrder: string;
    submitError: string;
    backToCart: string;
    errors: {
      name: string;
      phone: string;
      address: string;
      cardNumber: string;
      cardExpiry: string;
      cardCvv: string;
    };
  };
  confirmation: {
    title: string;
    subtitle: string;
    telegramSentNote: string;
    orderNumberLabel: string;
    customerLabel: string;
    phoneLabel: string;
    addressLabel: string;
    paymentLabel: string;
    itemsLabel: string;
    totalLabel: string;
    cashMethod: string;
    cardMethod: string;
    newOrderButton: string;
  };
  footer: {
    tagline: string;
    phoneTitle: string;
    phoneValue: string;
    hoursTitle: string;
    hoursValue: string;
    socialTitle: string;
    addressTitle: string;
    addressValue: string;
    rights: string;
    mapTitle: string;
    mapSubtitle: string;
    landmarkLabel: string;
    landmarkValue: string;
    coordinatesLabel: string;
    copyCoords: string;
    copiedCoords: string;
    openYandex: string;
    openGoogle: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationSchema> = {
  uz: {
    brandName: 'Noor Burger',
    currency: "so'm",
    nav: {
      menu: 'Menyu',
      promos: 'Aksiyalar',
      contact: 'Aloqa',
      cart: 'Savatcha',
      login: 'Kirish',
      logout: 'Chiqish',
    },
    auth: {
      welcomeTitle: 'Noor Burger dunyosiga xush kelibsiz',
      welcomeSubtitle: "Mazali burgerlar, issiq pitsalar va salqin ichimliklarni buyurtma qilish uchun ma'lumotlaringizni kiriting.",
      fullNameLabel: 'Ism-familiya',
      fullNamePlaceholder: 'Masalan: Jasur Karimov',
      phoneLabel: 'Telefon raqam',
      phonePlaceholder: '+998 90 123 45 67',
      submitButton: 'Kirish',
      nameError: "Iltimos, ism-familiyangizni kiriting (kamida 2 ta harf).",
      phoneError: "Telefon raqamni to'g'ri formatda kiriting: +998 XX XXX XX XX",
      heroCaption: 'Har bir tishlamda olovda pishgan lazzat',
      heroSubcaption: 'Yangi bulochka, 100% halol mol go‘shti va maxsus souslar.',
      benefits: ['25–35 daqiqada yetkazib berish', 'Doimo issiq va yangi', 'Qulay naqd va karta to‘lovi'],
    },
    hero: {
      kicker: 'Halol · Issiq · Tezkor yetkazib berish',
      title: 'Haqiqiy ta’m va olovli burgerlar uyingizda',
      subtitle: 'Yumshoq briosh bulochka, eritilgan chedder pishlog‘i, pechda pishgan pitsalar va salqin gazli ichimliklar — hammasi bir joyda.',
      primaryCta: 'Menyuni ko‘rish',
      secondaryCta: 'Aksiyalarni ko‘rish',
      deliveryTime: '25–35 daq',
      freshPromise: '100% yangi mahsulotlar',
      ratingLabel: '4.9 mijozlar bahosi',
    },
    banners: {
      sectionTitle: 'Maxsus takliflar va xitlar',
      sectionSubtitle: 'Lavash, Doner, Burger, Pitsa, Hot-Dog, Snack, Setlar va salqin ichimliklar',
    },
    menu: {
      sectionTitle: 'Bizning menyu',
      sectionSubtitle: 'O‘zingizga yoqqan toifani tanlang yoki qidiruv orqali tez toping',
      searchPlaceholder: 'Taom yoki ichimlik qidirish...',
      clearSearch: 'Tozalash',
      categories: {
        all: 'Barchasi',
        burgers: 'Burgerlar',
        pizzas: 'Pitsalar',
        lavash: 'Lavash & Doner',
        hotdogs: 'Hot-Dog',
        snacks: 'Snacklar',
        sets: 'Setlar',
        drinks: 'Gazli suvlar',
      },
      addToCart: 'Savatga qo‘shish',
      inCart: 'Savatda',
      emptyTitle: 'Hech narsa topilmadi',
      emptySubtitle: 'Boshqa kalit so‘z bilan qidirib ko‘ring yoki barcha toifalarni tanlang.',
      resetFilters: 'Barchasini ko‘rsatish',
    },
    cart: {
      title: 'Savatchangiz',
      emptyTitle: 'Savatcha hozircha bo‘sh',
      emptySubtitle: 'Mazali burger, pitsa yoki ichimlik qo‘shib buyurtmani boshlang.',
      browseMenu: 'Menyuga o‘tish',
      itemTotal: 'Jami',
      totalLabel: 'Umumiy summa',
      checkoutButton: 'Harid qilish',
      removeItem: 'O‘chirish',
      itemsCountLabel: 'ta mahsulot',
    },
    checkout: {
      title: 'Buyurtmani rasmiylashtirish',
      subtitle: 'Yetkazib berish ma’lumotlari va to‘lov usulini tanlang',
      nameLabel: 'Xaridor ismi',
      phoneLabel: 'Telefon raqam',
      addressLabel: 'Yetkazib berish manzili',
      addressPlaceholder: 'Tuman, ko‘cha, uy va xonadon raqami',
      orderSummaryTitle: 'Buyurtma tarkibi',
      paymentTitle: 'To‘lov usuli',
      cashOption: 'Naqd pul',
      cashDesc: 'Buyurtmani olganda kuryerga to‘lash',
      cardOption: 'Karta orqali to‘lash',
      cardDesc: 'Demo to‘lov (Payme / Click ulashga tayyor)',
      cardNumberLabel: 'Karta raqami',
      cardExpiryLabel: 'Amal qilish muddati',
      cardCvvLabel: 'CVV',
      demoNote: "Bu demo to‘lov oynasi: haqiqiy pul yechilmaydi va karta ma’lumotlari saqlanmaydi. Keyinchalik Payme / Click ulanadi.",
      totalPayable: 'To‘lanadigan summa',
      confirmOrder: 'Buyurtmani tasdiqlash',
      submittingOrder: 'Yuborilmoqda...',
      submitError: 'Buyurtmani yuborishda xatolik yuz berdi. Qaytadan urinib ko‘ring.',
      backToCart: 'Savatchaga qaytish',
      errors: {
        name: "Ismingizni kiriting.",
        phone: "Telefon raqam +998 XX XXX XX XX formatida bo‘lishi kerak.",
        address: "Yetkazib berish manzilini kiriting (kamida 5 ta belgi).",
        cardNumber: "16 xonali karta raqamini to‘liq kiriting.",
        cardExpiry: "Amal qilish muddatini MM/YY formatida kiriting.",
        cardCvv: "3 xonali CVV kodni kiriting.",
      },
    },
    confirmation: {
      title: 'Buyurtmangiz qabul qilindi!',
      subtitle: 'Oshxonamiz buyurtmangizni tayyorlashni boshladi. Tez orada kuryer bog‘lanadi.',
      telegramSentNote: 'Buyurtma cheki Telegram bot orqali yuborildi.',
      orderNumberLabel: 'Buyurtma raqami',
      customerLabel: 'Xaridor',
      phoneLabel: 'Telefon',
      addressLabel: 'Manzil',
      paymentLabel: 'To‘lov usuli',
      itemsLabel: 'Buyurtma qilingan mahsulotlar',
      totalLabel: 'Jami summa',
      cashMethod: 'Naqd pul',
      cardMethod: 'Karta orqali (Demo)',
      newOrderButton: 'Yana buyurtma berish',
    },
    footer: {
      tagline: 'Uychi tumanidagi eng mazali burger, pitsa va hot doglar uyi. Har kuni issiq va sifatli xizmat.',
      phoneTitle: 'Aloqa telefoni',
      phoneValue: '+998 95 309 15 15',
      hoursTitle: 'Ish vaqti',
      hoursValue: 'Har kuni: 09:00 – 23:30',
      socialTitle: 'Ijtimoiy tarmoqlar',
      addressTitle: 'Manzil',
      addressValue: 'Uychi tumani, masjid nargi betida',
      rights: '© 2026 Noor Burger. Barcha huquqlar himoyalangan.',
      mapTitle: 'Bizning manzil va xarita',
      mapSubtitle: 'Namangan viloyati, Uychi tumani — tashrif buyuring yoki tezkor yetkazib berishga buyurtma bering',
      landmarkLabel: 'Mo‘ljal',
      landmarkValue: 'Amir Temur ko‘chasi, masjid nargi betida (Bog‘ MFY)',
      coordinatesLabel: 'Lakatsiya koordinatasi',
      copyCoords: 'Nusxalash',
      copiedCoords: 'Nusxalandi',
      openYandex: 'Yandex Xaritada ochish',
      openGoogle: 'Google Xaritada ochish',
    },
  },
  ru: {
    brandName: 'Noor Burger',
    currency: 'сум',
    nav: {
      menu: 'Меню',
      promos: 'Акции',
      contact: 'Контакты',
      cart: 'Корзина',
      login: 'Войти',
      logout: 'Выйти',
    },
    auth: {
      welcomeTitle: 'Добро пожаловать в Noor Burger',
      welcomeSubtitle: 'Введите ваши данные, чтобы заказать сочные бургеры, горячую пиццу и прохладные напитки.',
      fullNameLabel: 'Имя и фамилия',
      fullNamePlaceholder: 'Например: Жасур Каримов',
      phoneLabel: 'Номер телефона',
      phonePlaceholder: '+998 90 123 45 67',
      submitButton: 'Войти',
      nameError: 'Пожалуйста, введите имя и фамилию (минимум 2 буквы).',
      phoneError: 'Введите номер в формате: +998 XX XXX XX XX',
      heroCaption: 'Сочный вкус на огне в каждом кусочке',
      heroSubcaption: 'Свежая булочка бриошь, 100% халяльная говядина и фирменные соусы.',
      benefits: ['Доставка за 25–35 минут', 'Всегда горячо и свежо', 'Оплата наличными или картой'],
    },
    hero: {
      kicker: 'Халяль · Горячее · Быстрая доставка',
      title: 'Настоящий вкус сочных бургеров у вас дома',
      subtitle: 'Мягкая булочка бриошь, расплавленный сыр чеддер, пицца из печи и освежающие газированные напитки — всё в одном месте.',
      primaryCta: 'Смотреть меню',
      secondaryCta: 'Смотреть акции',
      deliveryTime: '25–35 мин',
      freshPromise: '100% свежие продукты',
      ratingLabel: '4.9 оценка гостей',
    },
    banners: {
      sectionTitle: 'Специальные предложения',
      sectionSubtitle: 'Любимые блюда и выгодные акции дня',
    },
    menu: {
      sectionTitle: 'Наше меню',
      sectionSubtitle: 'Выберите категорию или воспользуйтесь поиском',
      searchPlaceholder: 'Поиск блюд и напитков...',
      clearSearch: 'Очистить',
      categories: {
        all: 'Все',
        burgers: 'Бургеры',
        pizzas: 'Пицца',
        lavash: 'Лаваш и Донер',
        hotdogs: 'Хот-доги',
        snacks: 'Снэки',
        sets: 'Сеты',
        drinks: 'Напитки',
      },
      addToCart: 'В корзину',
      inCart: 'В корзине',
      emptyTitle: 'Ничего не найдено',
      emptySubtitle: 'Попробуйте другое слово или выберите все категории.',
      resetFilters: 'Показать всё',
    },
    cart: {
      title: 'Ваша корзина',
      emptyTitle: 'Корзина пока пуста',
      emptySubtitle: 'Добавьте сочный бургер, пиццу или напиток, чтобы оформить заказ.',
      browseMenu: 'Перейти в меню',
      itemTotal: 'Сумма',
      totalLabel: 'Итого',
      checkoutButton: 'Оформить заказ',
      removeItem: 'Удалить',
      itemsCountLabel: 'шт.',
    },
    checkout: {
      title: 'Оформление заказа',
      subtitle: 'Проверьте данные доставки и выберите способ оплаты',
      nameLabel: 'Имя покупателя',
      phoneLabel: 'Номер телефона',
      addressLabel: 'Адрес доставки',
      addressPlaceholder: 'Район, улица, дом и квартира',
      orderSummaryTitle: 'Состав заказа',
      paymentTitle: 'Способ оплаты',
      cashOption: 'Наличными',
      cashDesc: 'Оплата курьеру при получении',
      cardOption: 'Оплата картой',
      cardDesc: 'Демо-оплата (готово для Payme / Click)',
      cardNumberLabel: 'Номер карты',
      cardExpiryLabel: 'Срок действия',
      cardCvvLabel: 'CVV',
      demoNote: 'Это демо-оплата: средства не списываются, а данные карты не сохраняются. В будущем можно подключить Payme / Click.',
      totalPayable: 'К оплате',
      confirmOrder: 'Подтвердить заказ',
      submittingOrder: 'Отправка...',
      submitError: 'Не удалось отправить заказ. Попробуйте ещё раз.',
      backToCart: 'Назад в корзину',
      errors: {
        name: 'Введите ваше имя.',
        phone: 'Телефон должен быть в формате +998 XX XXX XX XX.',
        address: 'Укажите адрес доставки (минимум 5 символов).',
        cardNumber: 'Введите полный 16-значный номер карты.',
        cardExpiry: 'Введите срок действия в формате MM/YY.',
        cardCvv: 'Введите 3-значный CVV код.',
      },
    },
    confirmation: {
      title: 'Ваш заказ принят!',
      subtitle: 'Кухня уже начала готовить ваш заказ. Курьер скоро свяжется с вами.',
      telegramSentNote: 'Чек заказа успешно отправлен в Telegram.',
      orderNumberLabel: 'Номер заказа',
      customerLabel: 'Покупатель',
      phoneLabel: 'Телефон',
      addressLabel: 'Адрес',
      paymentLabel: 'Способ оплаты',
      itemsLabel: 'Заказанные блюда',
      totalLabel: 'Общая сумма',
      cashMethod: 'Наличными',
      cardMethod: 'Картой (Демо)',
      newOrderButton: 'Сделать новый заказ',
    },
    footer: {
      tagline: 'Дом самых вкусных бургеров, пиццы и хот-догов в Уйчи. Горячо, вкусно и быстро каждый день.',
      phoneTitle: 'Телефон',
      phoneValue: '+998 95 309 15 15',
      hoursTitle: 'Время работы',
      hoursValue: 'Ежедневно: 09:00 – 23:30',
      socialTitle: 'Социальные сети',
      addressTitle: 'Адрес',
      addressValue: 'Уйчинский район, напротив мечети',
      rights: '© 2026 Noor Burger. Все права защищены.',
      mapTitle: 'Локация и карта проезда',
      mapSubtitle: 'Наманганская область, Уйчинский район — приходите в гости или закажите быструю доставку',
      landmarkLabel: 'Ориентир',
      landmarkValue: 'Улица Амира Темура, напротив мечети (МФЙ Боғ)',
      coordinatesLabel: 'Координаты',
      copyCoords: 'Копировать',
      copiedCoords: 'Скопировано',
      openYandex: 'Открыть в Яндекс Картах',
      openGoogle: 'Открыть в Google Картах',
    },
  },
  en: {
    brandName: 'Noor Burger',
    currency: 'so‘m',
    nav: {
      menu: 'Menu',
      promos: 'Specials',
      contact: 'Contact',
      cart: 'Cart',
      login: 'Sign in',
      logout: 'Log out',
    },
    auth: {
      welcomeTitle: 'Welcome to Noor Burger',
      welcomeSubtitle: 'Enter your details to order flame-grilled burgers, wood-fired pizzas, and chilled drinks.',
      fullNameLabel: 'Full name',
      fullNamePlaceholder: 'e.g. Jasur Karimov',
      phoneLabel: 'Phone number',
      phonePlaceholder: '+998 90 123 45 67',
      submitButton: 'Continue',
      nameError: 'Please enter your full name (at least 2 characters).',
      phoneError: 'Enter a valid phone number: +998 XX XXX XX XX',
      heroCaption: 'Flame-grilled flavor in every bite',
      heroSubcaption: 'Fresh brioche buns, 100% halal beef, and signature house sauces.',
      benefits: ['25–35 min fast delivery', 'Always hot & fresh', 'Easy cash or card payment'],
    },
    hero: {
      kicker: 'Halal · Piping Hot · Fast Delivery',
      title: 'Bold craft burgers & hot pizza at your door',
      subtitle: 'Toasted brioche buns, melted aged cheddar, oven-baked pizzas, and ice-cold sparkling drinks — made fresh to order.',
      primaryCta: 'Explore Menu',
      secondaryCta: 'View Specials',
      deliveryTime: '25–35 min',
      freshPromise: '100% fresh ingredients',
      ratingLabel: '4.9 customer rating',
    },
    banners: {
      sectionTitle: 'Daily specials & favorites',
      sectionSubtitle: 'Chef combos and signature crowd-pleasers',
    },
    menu: {
      sectionTitle: 'Our Menu',
      sectionSubtitle: 'Pick a category or search for your favorite craving',
      searchPlaceholder: 'Search burgers, pizza, drinks...',
      clearSearch: 'Clear',
      categories: {
        all: 'All',
        burgers: 'Burgers',
        pizzas: 'Pizzas',
        lavash: 'Lavash & Doner',
        hotdogs: 'Hot Dogs',
        snacks: 'Snacks',
        sets: 'Combos',
        drinks: 'Drinks',
      },
      addToCart: 'Add to cart',
      inCart: 'In cart',
      emptyTitle: 'No items found',
      emptySubtitle: 'Try a different search term or switch back to all categories.',
      resetFilters: 'Show all items',
    },
    cart: {
      title: 'Your Cart',
      emptyTitle: 'Your cart is empty',
      emptySubtitle: 'Add a burger, pizza, or cold drink to get your order started.',
      browseMenu: 'Browse menu',
      itemTotal: 'Subtotal',
      totalLabel: 'Total',
      checkoutButton: 'Proceed to Order',
      removeItem: 'Remove',
      itemsCountLabel: 'items',
    },
    checkout: {
      title: 'Checkout',
      subtitle: 'Confirm delivery details and select your payment method',
      nameLabel: 'Customer name',
      phoneLabel: 'Phone number',
      addressLabel: 'Delivery address',
      addressPlaceholder: 'District, street, building & apartment',
      orderSummaryTitle: 'Order items',
      paymentTitle: 'Payment method',
      cashOption: 'Cash on delivery',
      cashDesc: 'Pay the courier upon arrival',
      cardOption: 'Pay by card',
      cardDesc: 'Demo payment (Payme / Click ready)',
      cardNumberLabel: 'Card number',
      cardExpiryLabel: 'Expiry date',
      cardCvvLabel: 'CVV',
      demoNote: 'This is a demo payment form: no real charges occur and card details are never stored. Payme / Click can be connected later.',
      totalPayable: 'Total amount',
      confirmOrder: 'Place Order',
      submittingOrder: 'Sending...',
      submitError: 'Could not submit order. Please try again.',
      backToCart: 'Back to cart',
      errors: {
        name: 'Please enter your name.',
        phone: 'Phone number must follow +998 XX XXX XX XX.',
        address: 'Please enter a delivery address (min 5 characters).',
        cardNumber: 'Please enter a complete 16-digit card number.',
        cardExpiry: 'Enter expiry in MM/YY format.',
        cardCvv: 'Enter a 3-digit CVV code.',
      },
    },
    confirmation: {
      title: 'Your order is confirmed!',
      subtitle: 'Our kitchen has started preparing your meal. Our courier will reach out soon.',
      telegramSentNote: 'Order receipt was sent to Telegram.',
      orderNumberLabel: 'Order number',
      customerLabel: 'Customer',
      phoneLabel: 'Phone',
      addressLabel: 'Address',
      paymentLabel: 'Payment method',
      itemsLabel: 'Ordered items',
      totalLabel: 'Total amount',
      cashMethod: 'Cash on delivery',
      cardMethod: 'Card payment (Demo)',
      newOrderButton: 'Place another order',
    },
    footer: {
      tagline: 'Home of craft burgers, oven-baked pizzas, and hot dogs in Uychi. Served hot every day.',
      phoneTitle: 'Contact phone',
      phoneValue: '+998 95 309 15 15',
      hoursTitle: 'Opening hours',
      hoursValue: 'Daily: 09:00 – 23:30',
      socialTitle: 'Social media',
      addressTitle: 'Address',
      addressValue: 'Uychi district, across from the mosque',
      rights: '© 2026 Noor Burger. All rights reserved.',
      mapTitle: 'Location & Map',
      mapSubtitle: 'Uychi district, Namangan region — visit us in person or order fast delivery',
      landmarkLabel: 'Landmark',
      landmarkValue: 'Amir Temur street, across from the mosque',
      coordinatesLabel: 'Coordinates',
      copyCoords: 'Copy',
      copiedCoords: 'Copied',
      openYandex: 'Open in Yandex Maps',
      openGoogle: 'Open in Google Maps',
    },
  },
};
