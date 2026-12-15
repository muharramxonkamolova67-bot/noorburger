import type { MarqueeBannerItem, MenuItem } from '../types.ts';

export const IMAGES = {
  hero: '/src/assets/images/hero_noor_burger_1797143286563.jpg',
  classicBurger: '/src/assets/images/burger_classic_single_1797143843135.jpg',
  cheeseburger: '/src/assets/images/burger_cheeseburger_melt_1797145247127.jpg',
  beefBurger: '/src/assets/images/cat_burger_beef_1797143287436.jpg',
  crispyChickenBurger: '/src/assets/images/burger_crispy_chicken_1797143843395.jpg',
  spicyChickenBurger: '/src/assets/images/cat_burger_chicken_1797143287158.jpg',
  pizzaPepperoni: '/src/assets/images/cat_pizza_artisan_1797143287258.jpg',
  pizzaMargheritaCheese: '/src/assets/images/pizza_margherita_cheese_1797143844427.jpg',
  pizzaMeat: '/src/assets/images/pizza_meat_mushroom_1797143844643.jpg',
  pizzaChicken: '/src/assets/images/pizza_chicken_ranch_1797145245754.jpg',
  pizzaMushroom: '/src/assets/images/pizza_mushroom_creamy_1797145245958.jpg',
  lavashBeef: '/src/assets/images/lavash_classic_beef_1797145388687.jpg',
  lavashCheese: '/src/assets/images/lavash_cheese_melt_1797145842132.jpg',
  lavashChicken: '/src/assets/images/lavash_chicken_wrap_1797145840923.jpg',
  lavashSpicy: '/src/assets/images/lavash_spicy_chili_1797145844390.jpg',
  donerNonBurger: '/src/assets/images/doner_non_burger_1797145389810.jpg',
  donerChicken: '/src/assets/images/doner_chicken_pita_1797145842206.jpg',
  iskender: '/src/assets/images/iskender_doner_plate_1797145844472.jpg',
  hotdogClassic: '/src/assets/images/hotdog_classic_ketchup_1797143846034.jpg',
  hotdogCheese: '/src/assets/images/cat_hotdog_cheese_1797143287441.jpg',
  hotdogSpicy: '/src/assets/images/hotdog_spicy_jalapeno_1797145246159.jpg',
  hotdogDouble: '/src/assets/images/hotdog_double_sausage_1797145246533.jpg',
  hotdogChicken: '/src/assets/images/hotdog_chicken_garlic_1797145245770.jpg',
  snackFries: '/src/assets/images/snack_french_fries_1797145389037.jpg',
  snackNuggets: '/src/assets/images/snack_crispy_nuggets_1797145389089.jpg',
  snackCheeseSticks: '/src/assets/images/snack_cheese_sticks_1797145388508.jpg',
  comboSet: '/src/assets/images/combo_noor_set_1797145389248.jpg',
  comboMix: '/src/assets/images/combo_mix_feast_1797145843808.jpg',
  drinkCola: '/src/assets/images/drink_cola_ice_1797143846182.jpg',
  drinks: '/src/assets/images/cat_gazli_drinks_1797143288436.jpg',
};

export const MENU_ITEMS: MenuItem[] = [
  // BURGERS (26 000 – 44 000 so'm)
  {
    id: 'burger-gamburger',
    category: 'burgers',
    price: 26000,
    image: IMAGES.classicBurger,
    name: {
      uz: 'Gamburger',
      ru: 'Гамбургер',
      en: 'Classic Hamburger',
    },
    description: {
      uz: 'Olovda pishgan mol go‘shti kotleti, yangi pomidor, tuzlangan bodring va maxsus sous.',
      ru: 'Сочная говяжья котлета на гриле, свежий томат, маринованные огурцы и фирменный соус.',
      en: 'Flame-grilled beef patty, ripe tomato, crisp pickles, and house burger sauce.',
    },
  },
  {
    id: 'burger-chizburger',
    category: 'burgers',
    price: 30000,
    image: IMAGES.cheeseburger,
    name: {
      uz: 'Chizburger',
      ru: 'Чизбургер',
      en: 'Cheeseburger',
    },
    description: {
      uz: 'Shirali mol go‘shti, eritilgan chedder pishlog‘i, karam bargi va yumshoq briosh bulochka.',
      ru: 'Сочная говядина, расплавленный сыр чеддер, хрустящий салат и мягкая булочка бриошь.',
      en: 'Juicy beef patty, melted aged cheddar, crisp lettuce, and toasted brioche bun.',
    },
  },
  {
    id: 'burger-double',
    category: 'burgers',
    price: 39000,
    image: IMAGES.beefBurger,
    highlight: { uz: 'Xit', ru: 'Хит', en: 'Popular' },
    name: {
      uz: 'Double burger',
      ru: 'Дабл бургер',
      en: 'Double Burger',
    },
    description: {
      uz: 'Ikki qavat mol go‘shti kotleti, qo‘shaloq chedder pishlog‘i va qarsildoq piyoz.',
      ru: 'Двойная говяжья котлета, двойной сыр чеддер и карамелизированный лук.',
      en: 'Double smashed beef patties, double cheddar cheese, and caramelized onions.',
    },
  },
  {
    id: 'burger-chicken',
    category: 'burgers',
    price: 28000,
    image: IMAGES.crispyChickenBurger,
    name: {
      uz: 'Chicken burger',
      ru: 'Чикен бургер',
      en: 'Crispy Chicken Burger',
    },
    description: {
      uz: 'Qarsildoq tovuq filesi, yangi salat bargi va mayin sarimsoqli qaymoq sousi.',
      ru: 'Хрустящее куриное филе, свежий салат и нежный сливочно-чесночный соус.',
      en: 'Golden crispy chicken breast fillet, fresh slaw, and creamy garlic sauce.',
    },
  },
  {
    id: 'burger-spicy',
    category: 'burgers',
    price: 33000,
    image: IMAGES.spicyChickenBurger,
    name: {
      uz: 'Spicy burger',
      ru: 'Спайси бургер',
      en: 'Spicy Jalapeño Burger',
    },
    description: {
      uz: 'Achchiq tovuq filesi, xalapenyo qalampiri, pishloq va olovli chili sousi.',
      ru: 'Острое куриное филе, перчики халапеньо, сыр чеддер и пикантный соус чили.',
      en: 'Spicy glazed chicken, pickled jalapeños, melted cheddar, and fiery chili sauce.',
    },
  },
  {
    id: 'burger-noor-special',
    category: 'burgers',
    price: 44000,
    image: IMAGES.hero,
    highlight: { uz: 'Shef tanlovi', ru: 'От шефа', en: 'Chef Special' },
    name: {
      uz: 'Noor maxsus burger',
      ru: 'Фирменный Noor бургер',
      en: 'Noor Special Burger',
    },
    description: {
      uz: 'Ikki qavatli premium mol go‘shti, chedder, qovurilgan piyoz va Noor maxsus trufel sousi.',
      ru: 'Двойная премиум-говядина, чеддер, томлёный лук и секретный фирменный соус Noor.',
      en: 'Double prime beef, aged cheddar, sweet grilled onions, and signature Noor sauce.',
    },
  },

  // PIZZAS (62 000 – 105 000 so'm)
  {
    id: 'pizza-margarita',
    category: 'pizzas',
    price: 62000,
    image: IMAGES.pizzaMargheritaCheese,
    imageOrigin: '23% 54%',
    imageScale: 1.85,
    name: {
      uz: 'Margarita',
      ru: 'Маргарита',
      en: 'Margherita',
    },
    description: {
      uz: 'Italyan tomat sousi, cho‘ziluvchan motsarella pishlog‘i va yangi rayhon barglari.',
      ru: 'Томатный соус из спелых томатов, тягучая моцарелла и свежий базилик.',
      en: 'San Marzano tomato sauce, bubbling mozzarella, and fresh sweet basil.',
    },
  },
  {
    id: 'pizza-pepperoni',
    category: 'pizzas',
    price: 85000,
    image: IMAGES.pizzaPepperoni,
    highlight: { uz: 'Xit', ru: 'Хит', en: 'Bestseller' },
    name: {
      uz: 'Pepperoni',
      ru: 'Пепперони',
      en: 'Pepperoni',
    },
    description: {
      uz: 'Halol mol go‘shtli pepperoni kolbasasi, ko‘p motsarella va qarsildoq chetli xamir.',
      ru: 'Халяльная пепперони, щедрый слой моцареллы и хрустящее тесто из печи.',
      en: 'Crispy halal beef pepperoni, rich mozzarella, and stone-baked golden crust.',
    },
  },
  {
    id: 'pizza-four-cheese',
    category: 'pizzas',
    price: 89000,
    image: IMAGES.pizzaMargheritaCheese,
    imageOrigin: '77% 54%',
    imageScale: 1.85,
    name: {
      uz: 'To‘rt pishloqli',
      ru: 'Четыре сыра',
      en: 'Four Cheese',
    },
    description: {
      uz: 'Motsarella, chedder, parmezan va dor-blyu pishloqlarining qaymoqli uyg‘unligi.',
      ru: 'Сливочное сочетание моцареллы, чеддера, пармезана и ароматного дор-блю.',
      en: 'Creamy blend of mozzarella, sharp cheddar, aged parmesan, and blue cheese.',
    },
  },
  {
    id: 'pizza-meat',
    category: 'pizzas',
    price: 105000,
    image: IMAGES.pizzaMeat,
    highlight: { uz: 'To‘yimli', ru: 'Сытная', en: 'Hearty' },
    name: {
      uz: 'Go‘shtli pitsa',
      ru: 'Мясная пицца',
      en: 'All-Meat Feast',
    },
    description: {
      uz: 'Dimlangan mol go‘shti, dudlangan kolbasa, tovuq go‘shti, motsarella va barbekyu sousi.',
      ru: 'Томлёная говядина, копчёная колбаса, нежная курица, моцарелла и соус барбекю.',
      en: 'Slow-roasted beef, smoked sausage, tender chicken, mozzarella, and BBQ drizzle.',
    },
  },
  {
    id: 'pizza-chicken',
    category: 'pizzas',
    price: 78000,
    image: IMAGES.pizzaChicken,
    name: {
      uz: 'Tovuqli pitsa',
      ru: 'Куриная пицца',
      en: 'Chicken Ranch Pizza',
    },
    description: {
      uz: 'Ziravorlangan tovuq filesi, shirin jo‘xori, motsarella va mayin ranch sousi.',
      ru: 'Пряное куриное филе, сладкая кукуруза, моцарелла и нежный соус ранч.',
      en: 'Seasoned grilled chicken, sweet corn, melted mozzarella, and creamy ranch.',
    },
  },
  {
    id: 'pizza-mushroom',
    category: 'pizzas',
    price: 74000,
    image: IMAGES.pizzaMushroom,
    name: {
      uz: 'Qo‘ziqorinli pitsa',
      ru: 'Грибная пицца',
      en: 'Wild Mushroom Pizza',
    },
    description: {
      uz: 'Qovurilgan shampinyon qo‘ziqorinlari, qaymoqli oq sous, motsarella va oregano.',
      ru: 'Ароматные шампиньоны, сливочный белый соус, моцарелла и орегано.',
      en: 'Roasted button mushrooms, velvety white cream sauce, mozzarella, and oregano.',
    },
  },

  // LAVASH & DONER (7 unique varieties with individual authentic photos)
  {
    id: 'lavash-beef',
    category: 'lavash',
    price: 34000,
    image: IMAGES.lavashBeef,
    highlight: { uz: 'Xit', ru: 'Хит', en: 'Popular' },
    name: {
      uz: 'Mol go‘shtli Lavash',
      ru: 'Лаваш с говядиной',
      en: 'Classic Beef Lavash',
    },
    description: {
      uz: 'Halol mol go‘shti, qarsildoq fri, yangi pomidor, bodring va mayin sarimsoq sousi.',
      ru: 'Сочная говядина халяль, хрустящий фри, свежие томаты, огурцы и чесночный соус.',
      en: 'Grilled halal beef strips, crispy fries, tomatoes, cucumber, and garlic mayo.',
    },
  },
  {
    id: 'lavash-cheese',
    category: 'lavash',
    price: 38000,
    image: IMAGES.lavashCheese,
    highlight: { uz: 'Pishloqli', ru: 'Сырный', en: 'Cheesy' },
    name: {
      uz: 'Pishloqli Lavash',
      ru: 'Сырный Лаваш',
      en: 'Melted Cheese Lavash',
    },
    description: {
      uz: 'Qarsildoq qilib qovurilgan lavash ichida eritilgan chedder pishlog‘i, mol go‘shti va fri.',
      ru: 'Хрустящий лаваш-гриль с тягучим расплавленным чеддером, говядиной и фри.',
      en: 'Grilled flatbread oozing with melted cheddar cheese, beef strips, and fries.',
    },
  },
  {
    id: 'lavash-chicken',
    category: 'lavash',
    price: 31000,
    image: IMAGES.lavashChicken,
    name: {
      uz: 'Tovuqli Lavash',
      ru: 'Куриный Лаваш',
      en: 'Grilled Chicken Lavash',
    },
    description: {
      uz: 'Ziravorlangan tovuq filesi, qarsildoq salat bargi, pomidor va qaymoqli ranch sousi.',
      ru: 'Сочное куриное филе на гриле, свежий салат, томаты и нежный сливочный соус.',
      en: 'Herb-grilled chicken breast, crisp lettuce, tomatoes, and creamy ranch.',
    },
  },
  {
    id: 'lavash-spicy',
    category: 'lavash',
    price: 36000,
    image: IMAGES.lavashSpicy,
    highlight: { uz: 'Achchiq', ru: 'Острый', en: 'Spicy' },
    name: {
      uz: 'Achchiq Lavash',
      ru: 'Острый Лаваш',
      en: 'Spicy Jalapeño Lavash',
    },
    description: {
      uz: 'Olovli chili sousi, xalapenyo halqalari, mol go‘shti, qizil piyoz va ko‘katlar.',
      ru: 'Пикантный соус чили, кольца халапеньо, пряная говядина, красный лук и зелень.',
      en: 'Seasoned beef, pickled jalapeños, red onions, and fiery chili glaze.',
    },
  },
  {
    id: 'doner-non-burger',
    category: 'lavash',
    price: 42000,
    image: IMAGES.donerNonBurger,
    highlight: { uz: 'Yangi', ru: 'Новинка', en: 'New' },
    name: {
      uz: 'Non-burger Doner',
      ru: 'Нон-бургер Донер',
      en: 'Tandir Non-Burger Doner',
    },
    description: {
      uz: 'Issiq kunjutli tandir noni ichida mol go‘shti, eritilgan pishloq, pomidor va doner sousi.',
      ru: 'Сочная говядина, сыр чеддер, томаты и фирменный соус в хрустящей лепёшке с кунжутом.',
      en: 'Crispy sesame tandir bread stuffed with sliced beef, melted cheddar, and sauces.',
    },
  },
  {
    id: 'doner-chicken',
    category: 'lavash',
    price: 29000,
    image: IMAGES.donerChicken,
    name: {
      uz: 'Tovuqli Doner',
      ru: 'Донер Куриный',
      en: 'Chicken Pita Doner',
    },
    description: {
      uz: 'Yumshoq issiq pita nonida tovuq go‘shti, qizil karam, pomidor va sarimsoq sousi.',
      ru: 'Мягкая пита, щедро наполненная курицей-гриль, капустой, томатами и чесночным соусом.',
      en: 'Warm toasted pita pocket packed with grilled chicken, red cabbage, and garlic sauce.',
    },
  },
  {
    id: 'doner-iskender',
    category: 'lavash',
    price: 59000,
    image: IMAGES.iskender,
    highlight: { uz: 'Tovoqda', ru: 'На тарелке', en: 'Platter' },
    name: {
      uz: 'Iskender Doner',
      ru: 'Искендер Донер',
      en: 'Iskender Doner Platter',
    },
    description: {
      uz: 'Pita non bo‘laklari ustida mol go‘shti doner, issiq tomat sousi, suzma va qovurilgan qalampir.',
      ru: 'Ломтики говяжьего донера на тёплой пите под томатным соусом со сливочным йогуртом.',
      en: 'Roasted beef doner over diced pita with warm tomato sauce, yogurt, and grilled pepper.',
    },
  },

  // HOT DOGS (16 000 – 25 000 so'm)
  {
    id: 'hotdog-classic',
    category: 'hotdogs',
    price: 16000,
    image: IMAGES.hotdogClassic,
    name: {
      uz: 'Klassik hot dog',
      ru: 'Классический хот-дог',
      en: 'Classic Hot Dog',
    },
    description: {
      uz: 'Grilda qovurilgan halol sosiska, yumshoq bulochka, ketchup va xantal sousi.',
      ru: 'Сосиска-гриль халяль в мягкой булочке с классическим кетчупом и горчицей.',
      en: 'Flame-grilled halal beef frank in a toasted bun with classic ketchup and mustard.',
    },
  },
  {
    id: 'hotdog-cheese',
    category: 'hotdogs',
    price: 19000,
    image: IMAGES.hotdogCheese,
    highlight: { uz: 'Xit', ru: 'Хит', en: 'Popular' },
    name: {
      uz: 'Pishloqli hot dog',
      ru: 'Сырный хот-дог',
      en: 'Cheesy Hot Dog',
    },
    description: {
      uz: 'Issiq chedder pishloq sousi bilan qoplangan sosiska va qarsildoq qovurilgan piyoz.',
      ru: 'Сосиска под тёплым соусом чеддер с хрустящим жареным луком и зеленью.',
      en: 'Grilled sausage drenched in warm cheddar cheese sauce with crispy fried onions.',
    },
  },
  {
    id: 'hotdog-spicy',
    category: 'hotdogs',
    price: 20000,
    image: IMAGES.hotdogSpicy,
    name: {
      uz: 'Achchiq hot dog',
      ru: 'Острый хот-дог',
      en: 'Spicy Hot Dog',
    },
    description: {
      uz: 'Xalapenyo bo‘laklari, achchiq chili sousi va dudlangan halol mol sosiskasi.',
      ru: 'Ломтики халапеньо, жгучий соус чили и копчёная говяжья сосиска.',
      en: 'Smoked beef sausage topped with sliced jalapeños and fiery chili mayo.',
    },
  },
  {
    id: 'hotdog-double',
    category: 'hotdogs',
    price: 25000,
    image: IMAGES.hotdogDouble,
    name: {
      uz: 'Double hot dog',
      ru: 'Дабл хот-дог',
      en: 'Double Hot Dog',
    },
    description: {
      uz: 'Ikkita shirali sosiska, qo‘shaloq pishloq, qarsildoq piyoz va maxsus sous.',
      ru: 'Две сочные сосиски, двойной сыр, хрустящий лук и фирменный соус.',
      en: 'Two grilled sausages loaded with double cheese, crispy onions, and house sauce.',
    },
  },
  {
    id: 'hotdog-chicken',
    category: 'hotdogs',
    price: 18000,
    image: IMAGES.hotdogChicken,
    name: {
      uz: 'Tovuqli hot dog',
      ru: 'Куриный хот-дог',
      en: 'Chicken Hot Dog',
    },
    description: {
      uz: 'Mayin tovuq sosiskasi, yangi bodring, karam salati va sarimsoqli sous.',
      ru: 'Нежная куриная сосиска, свежие огурцы, салат и чесночный соус.',
      en: 'Tender chicken sausage with fresh cucumber crunch, slaw, and garlic mayo.',
    },
  },

  // SNACKS (15 000 – 29 000 so'm)
  {
    id: 'snack-fries',
    category: 'snacks',
    price: 15000,
    image: IMAGES.snackFries,
    highlight: { uz: 'Xit', ru: 'Хит', en: 'Popular' },
    name: {
      uz: 'Kartoshka Fri',
      ru: 'Картофель Фри',
      en: 'Crispy French Fries',
    },
    description: {
      uz: 'Oltinrang qarsildoq fri, dengiz tuzi, ketchup va issiq pishloq sousi bilan.',
      ru: 'Золотистый хрустящий картофель фри с кетчупом и сырным соусом.',
      en: 'Golden salted French fries served hot with ketchup and cheddar dip.',
    },
  },
  {
    id: 'snack-nuggets',
    category: 'snacks',
    price: 24000,
    image: IMAGES.snackNuggets,
    imageOrigin: '26% 52%',
    imageScale: 1.82,
    name: {
      uz: 'Tovuqli Naggetslar (8 dona)',
      ru: 'Куриные Наггетсы (8 шт)',
      en: 'Crispy Chicken Nuggets (8 pcs)',
    },
    description: {
      uz: 'Tashqarisi qarsildoq, ichi yumshoq tovuq naggetslari va ikkita sous.',
      ru: 'Хрустящие снаружи и нежные внутри куриные наггетсы с двумя соусами.',
      en: 'Golden crunchy chicken breast nuggets served with garlic and sweet chili dips.',
    },
  },
  {
    id: 'snack-strips',
    category: 'snacks',
    price: 29000,
    image: IMAGES.snackNuggets,
    imageOrigin: '78% 44%',
    imageScale: 1.95,
    name: {
      uz: 'Crispy Strips Box',
      ru: 'Криспи Стрипсы',
      en: 'Crispy Chicken Strips',
    },
    description: {
      uz: 'Maxsus panirovkada qovurilgan shirali tovuq bo‘laklari va chili sousi.',
      ru: 'Сочные куриные стрипсы в фирменной панировке с соусом чили.',
      en: 'Tender spiced chicken tenders in extra-crispy coating with dipping sauce.',
    },
  },
  {
    id: 'snack-cheese-sticks',
    category: 'snacks',
    price: 22000,
    image: IMAGES.snackCheeseSticks,
    name: {
      uz: 'Pishloqli tayoqchalar',
      ru: 'Сырные палочки',
      en: 'Mozzarella Sticks & Rings',
    },
    description: {
      uz: 'Cho‘ziluvchan motsarella tayoqchalari va qarsildoq piyoz halqalari.',
      ru: 'Тягучие сырные палочки из моцареллы и хрустящие луковые кольца.',
      en: 'Gooey fried mozzarella cheese sticks & crispy onion rings with marinara.',
    },
  },

  // SETS / COMBOS (54 000 – 89 000 so'm)
  {
    id: 'set-noor-combo',
    category: 'sets',
    price: 54000,
    image: IMAGES.comboSet,
    highlight: { uz: 'Foydali', ru: 'Выгодно', en: 'Best Value' },
    name: {
      uz: 'Noor Burger Kombo Set',
      ru: 'Noor Бургер Комбо Сет',
      en: 'Noor Burger Combo Set',
    },
    description: {
      uz: 'Double Chizburger + Kartoshka Fri + 0.5L Coca-Cola + 2 ta maxsus sous.',
      ru: 'Дабл Чизбургер + Картофель Фри + Coca-Cola 0.5 л + 2 фирменных соуса.',
      en: 'Double Cheeseburger + Golden Fries + 0.5L Coca-Cola + 2 house dips.',
    },
  },
  {
    id: 'set-mix-kombo',
    category: 'sets',
    price: 89000,
    image: IMAGES.comboMix,
    highlight: { uz: 'Xit Set', ru: 'Хит Сет', en: 'Top Combo' },
    name: {
      uz: 'Mix Kombo To‘plami',
      ru: 'Микс Комбо Набор',
      en: 'Mix Combo Feast',
    },
    description: {
      uz: 'Double Burger + Hot-Dog + Katta Fri + Naggetslar + 2 ta salqin ichimlik.',
      ru: 'Дабл Бургер + Хот-дог + Большой Фри + Наггетсы + 2 прохладных напитка.',
      en: 'Double Burger + Hot Dog + Large Fries + Nuggets + 2 chilled drinks.',
    },
  },

  // DRINKS (10 000 so'm)
  {
    id: 'drink-coca-cola',
    category: 'drinks',
    price: 10000,
    image: IMAGES.drinkCola,
    name: {
      uz: 'Coca-Cola',
      ru: 'Coca-Cola',
      en: 'Coca-Cola',
    },
    description: {
      uz: 'Muzdek 0.5L gazli ichimlik — burger va pitsa bilan mukammal uyg‘unlik.',
      ru: 'Охлаждённый газированный напиток 0.5 л — идеальная пара к бургеру и пицце.',
      en: 'Ice-cold 0.5L classic sparkling cola, the perfect companion to any meal.',
    },
  },
  {
    id: 'drink-pepsi',
    category: 'drinks',
    price: 10000,
    image: IMAGES.drinks,
    imageOrigin: '24% 62%',
    imageScale: 2.05,
    name: {
      uz: 'Pepsi',
      ru: 'Pepsi',
      en: 'Pepsi',
    },
    description: {
      uz: 'Yorqin ta’mli salqin 0.5L gazli ichimlik, muz bo‘laklari bilan yanada tetik.',
      ru: 'Освежающий напиток 0.5 л с насыщенным вкусом и бодрящими пузырьками.',
      en: 'Crisp and refreshing 0.5L Pepsi served chilled for maximum refreshment.',
    },
  },
  {
    id: 'drink-fanta',
    category: 'drinks',
    price: 10000,
    image: IMAGES.drinks,
    imageOrigin: '50% 62%',
    imageScale: 2.05,
    name: {
      uz: 'Fanta',
      ru: 'Fanta',
      en: 'Fanta Orange',
    },
    description: {
      uz: 'Shirin apelsin ta’mli 0.5L gazli ichimlik, issiq kunda a’lo chanqovbosdi.',
      ru: 'Яркий апельсиновый газированный напиток 0.5 л для отличного настроения.',
      en: 'Vibrant sparkling orange soda 0.5L bursting with sunny citrus flavor.',
    },
  },
  {
    id: 'drink-sprite',
    category: 'drinks',
    price: 10000,
    image: IMAGES.drinks,
    imageOrigin: '76% 62%',
    imageScale: 2.05,
    name: {
      uz: 'Sprite',
      ru: 'Sprite',
      en: 'Sprite',
    },
    description: {
      uz: 'Limon va laym ta’mli tiniq, tetiklantiruvchi 0.5L gazli ichimlik.',
      ru: 'Прозрачный освежающий напиток 0.5 л со вкусом лимона и лайма.',
      en: 'Crisp lemon-lime sparkling soda 0.5L that cuts cleanly through rich flavors.',
    },
  },
];

export const MARQUEE_ROW_1: MarqueeBannerItem[] = [
  {
    id: 'promo-1',
    category: 'burgers',
    accent: 'red',
    image: IMAGES.hero,
    tag: { uz: 'Aksiya · -15%', ru: 'Акция · -15%', en: 'Promo · 15% Off' },
    title: {
      uz: 'Noor Maxsus + Fri + Cola',
      ru: 'Noor Спешл + Фри + Кола',
      en: 'Noor Special Combo',
    },
    subtitle: {
      uz: 'Tushlik va kechki ovqat uchun eng foydali kombo',
      ru: 'Самое выгодное комбо для обеда и ужина',
      en: 'Our signature flame-grilled meal bundle',
    },
  },
  {
    id: 'promo-2',
    category: 'lavash',
    accent: 'orange',
    image: IMAGES.lavashBeef,
    tag: { uz: 'Xit Lavash', ru: 'Хит Лаваш', en: 'Lavash Hit' },
    title: {
      uz: 'Mol go‘shtli Lavash',
      ru: 'Лаваш с говядиной',
      en: 'Classic Beef Lavash',
    },
    subtitle: {
      uz: 'Yangi sabzavotlar va qaymoqli sarimsoq sousi',
      ru: 'Свежие овощи и сливочный чесночный соус',
      en: 'Fresh veggies and creamy garlic sauce',
    },
  },
  {
    id: 'promo-3',
    category: 'pizzas',
    accent: 'amber',
    image: IMAGES.pizzaPepperoni,
    tag: { uz: 'Pechdan issiq', ru: 'С пылу с жару', en: 'Oven Fresh' },
    title: {
      uz: 'Pepperoni & 4 Pishloqli',
      ru: 'Пепперони и 4 Сыра',
      en: 'Artisan Stone-Baked Pizza',
    },
    subtitle: {
      uz: 'Cho‘ziluvchan motsarella va qarsildoq chetlar',
      ru: 'Тягучая моцарелла и хрустящие бортики',
      en: 'Bubbling mozzarella and crisp crust',
    },
  },
  {
    id: 'promo-4',
    category: 'sets',
    accent: 'red',
    image: IMAGES.comboSet,
    tag: { uz: 'Kombo Set', ru: 'Комбо Сет', en: 'Combo Set' },
    title: {
      uz: 'Noor Burger Kombo Set',
      ru: 'Noor Бургер Комбо Сет',
      en: 'Noor Burger Combo Set',
    },
    subtitle: {
      uz: 'Burger + Fri + Coca-Cola eng foydali narxda',
      ru: 'Бургер + Фри + Coca-Cola по выгодной цене',
      en: 'Burger + Fries + Cola bundle',
    },
  },
];

export const MARQUEE_ROW_2: MarqueeBannerItem[] = [
  {
    id: 'promo-5',
    category: 'hotdogs',
    accent: 'amber',
    image: IMAGES.hotdogClassic,
    tag: { uz: 'Tezkor tamaddi', ru: 'Быстрый перекус', en: 'Street Classic' },
    title: {
      uz: 'Klassik & Pishloqli Hot Dog',
      ru: 'Классик и Сырный Хот-дог',
      en: 'Classic & Cheese Hot Dogs',
    },
    subtitle: {
      uz: 'Issiq chedder sousi va qarsildoq piyoz',
      ru: 'Тёплый сырный соус и хрустящий лук',
      en: 'Warm cheddar melt and crispy onions',
    },
  },
  {
    id: 'promo-6',
    category: 'snacks',
    accent: 'orange',
    image: IMAGES.snackNuggets,
    tag: { uz: 'Qarsildoq Snack', ru: 'Хрустящие Снэки', en: 'Crispy Snacks' },
    title: {
      uz: 'Naggetslar & Kartoshka Fri',
      ru: 'Наггетсы и Картофель Фри',
      en: 'Nuggets & Golden Fries',
    },
    subtitle: {
      uz: 'Qaynoq holda mazali souslar bilan',
      ru: 'Горячие с фирменными соусами',
      en: 'Served hot with dipping sauces',
    },
  },
  {
    id: 'promo-7',
    category: 'lavash',
    accent: 'red',
    image: IMAGES.donerNonBurger,
    tag: { uz: 'Tandir Non-Burger', ru: 'Нон-Бургер', en: 'Non-Burger' },
    title: {
      uz: 'Non-burger Doner',
      ru: 'Нон-бургер Донер',
      en: 'Tandir Non-Burger Doner',
    },
    subtitle: {
      uz: 'Kunjutli issiq non va halol mol go‘shti',
      ru: 'Хрустящая лепёшка и сочная говядина',
      en: 'Sesame tandir bread with tender beef',
    },
  },
  {
    id: 'promo-8',
    category: 'drinks',
    accent: 'amber',
    image: IMAGES.drinks,
    tag: { uz: 'Muzdek salqin', ru: 'Ледяная свежесть', en: 'Ice Cold' },
    title: {
      uz: 'Coca-Cola, Fanta, Sprite',
      ru: 'Coca-Cola, Fanta, Sprite',
      en: 'Chilled Sparkling Drinks',
    },
    subtitle: {
      uz: 'Har bir buyurtmaga tetiklantiruvchi ichimliklar',
      ru: 'Освежающие напитки к каждому заказу',
      en: 'Crisp cold sodas & mineral water',
    },
  },
];
