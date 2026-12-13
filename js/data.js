/* ==========================================================================
   js/data.js — Single Source of Truth for Brand, Figures, Dishes & Schedule
   Edit any title, price, photo, or schedule here without touching layout code.
   ========================================================================== */

window.SITE_DATA = {
  brand: {
    name: 'SUVAI',
    tagline: 'CHINESE KITCHEN BY THE SEA',
    chineseSeal: '镬气',
    website: 'WWW.SUVAI.EXAMPLE',
    currency: '₹',
    phone: '+91 98204 51190',
    address: '14 Shoreline Promenade, Seafront Pavilion',
    company: 'Hasatz Solutions Private Limited'
  },

  hours: {
    // 0 = Sun, 1 = Mon, ... 6 = Sat. Closed on Mondays (null)
    schedule: {
      0: { open: '12:00', close: '23:30' },
      1: null,
      2: { open: '12:00', close: '23:30' },
      3: { open: '12:00', close: '23:30' },
      4: { open: '12:00', close: '23:30' },
      5: { open: '12:00', close: '23:30' },
      6: { open: '12:00', close: '23:30' }
    },
    timeSlots: ['12:30', '13:30', '18:00', '19:15', '20:30', '21:45']
  },

  tickerItems: [
    'DIM SUM BRUNCH · SATURDAY & SUNDAY',
    'SUNSET TABLES OPEN FROM 5:45 PM',
    'PRIVATE BEACH CABANAS FOR CELEBRATIONS',
    'TEA PAIRING MENU NOW POURING',
    'LIVE WOK STATION EVERY EVENING'
  ],

  /* 8 Signature Hero Ring Dishes (placed at 45° intervals) */
  signatureDishes: [
    {
      id: 'xlb',
      index: '01',
      category: 'TO START',
      titleTop: 'TRUFFLE',
      titleBottom: 'XIAO LONG BAO',
      name: 'Truffle Xiao Long Bao',
      chinese: '黑松露小笼包',
      price: 595,
      veg: false,
      description: 'Six soup dumplings, eighteen pleats each, a shaving of black truffle and ginger vinegar.',
      image: 'assets/dish-xlb.png',
      ingredients: ['Black Truffle', 'Ginger Strips', 'Chinkiang Vinegar', 'Scallion', 'Pork Broth', 'Bamboo Leaf']
    },
    {
      id: 'wontons',
      index: '02',
      category: 'TO START',
      titleTop: 'RED OIL',
      titleBottom: 'WONTONS',
      name: 'Red Oil Wontons',
      chinese: '红油抄手',
      price: 475,
      veg: false,
      description: 'Silky pork wontons in Sichuan chilli oil and black vinegar, crushed peanuts and sesame.',
      image: 'assets/dish-wontons.png',
      ingredients: ['Sichuan Chilli Oil', 'Black Vinegar', 'Crushed Peanuts', 'Toasted Sesame', 'Garlic', 'Spring Onion']
    },
    {
      id: 'kungpao',
      index: '03',
      category: 'FROM THE WOK',
      titleTop: 'KUNG PAO',
      titleBottom: 'PRAWNS',
      name: 'Kung Pao Prawns',
      chinese: '宫保大虾',
      price: 895,
      veg: false,
      description: 'Tiger prawns tossed at full flame with dried chillies, cashews and numbing Sichuan pepper.',
      image: 'assets/dish-kungpao.png',
      ingredients: ['Tiger Prawns', 'Dried Red Chilli', 'Roasted Cashews', 'Sichuan Pepper', 'Garlic', 'Scallion']
    },
    {
      id: 'greens',
      index: '04',
      category: 'FROM THE WOK',
      titleTop: 'CHARRED',
      titleBottom: 'PAK CHOI',
      name: 'Charred Pak Choi',
      chinese: '蒜蓉小白菜',
      price: 445,
      veg: true,
      description: 'Fire-tossed baby pak choi with wok-charred edges, crispy golden fried garlic and dried chillies.',
      image: 'assets/dish-greens.png',
      ingredients: ['Baby Pak Choi', 'Golden Fried Garlic', 'Dried Chilli', 'Sesame Oil', 'Light Soy']
    },
    {
      id: 'duck',
      index: '05',
      category: 'FROM THE ROAST',
      titleTop: 'CANTONESE',
      titleBottom: 'ROAST DUCK',
      name: 'Cantonese Roast Duck',
      chinese: '广式烧鸭',
      price: 1295,
      veg: false,
      description: 'Mahogany lacquered roast duck carved to order with plum sauce, cucumber and spring onion.',
      image: 'assets/dish-duck.png',
      ingredients: ['Five Spice', 'Star Anise', 'Plum Sauce', 'Cucumber Baton', 'Spring Onion', 'Maltose Glaze']
    },
    {
      id: 'dandan',
      index: '06',
      category: 'NOODLES & RICE',
      titleTop: 'DAN DAN',
      titleBottom: 'NOODLES',
      name: 'Dan Dan Noodles',
      chinese: '担担面',
      price: 545,
      veg: false,
      description: 'Hand-pulled wheat noodles over rich chilli-sesame paste, crispy minced chicken and bok choy.',
      image: 'assets/dish-dandan.png',
      ingredients: ['Sesame Paste', 'Chilli Oil', 'Crispy Chicken', 'Crushed Peanuts', 'Bok Choy', 'Preserved Mustard']
    },
    {
      id: 'friedrice',
      index: '07',
      category: 'NOODLES & RICE',
      titleTop: 'PRAWN XO',
      titleBottom: 'FRIED RICE',
      name: 'Prawn XO Fried Rice',
      chinese: 'XO酱虾仁炒饭',
      price: 645,
      veg: false,
      description: 'Smoky jasmine rice tossed with fluffy egg, charred prawns and a spoon of house XO sauce.',
      image: 'assets/dish-friedrice.png',
      ingredients: ['Jasmine Rice', 'House XO Sauce', 'Tiger Prawns', 'Spring Onion', 'Egg Ribbon', 'Garlic']
    },
    {
      id: 'mango',
      index: '08',
      category: 'SOMETHING SWEET',
      titleTop: 'MANGO',
      titleBottom: 'POMELO SAGO',
      name: 'Mango Pomelo Sago',
      chinese: '杨枝甘露',
      price: 395,
      veg: true,
      description: 'Velvety Alphonso mango cream, chilled sago pearls, fresh pomelo segments and mint.',
      image: 'assets/dish-mango.png',
      ingredients: ['Alphonso Mango', 'Pink Pomelo', 'Sago Pearls', 'Coconut Cream', 'Fresh Mint', 'Lime Zest']
    }
  ],

  /* Full "Set Your Own Table" catalog (uses generated dish plates + category tabs) */
  tableCategories: [
    { id: 'start', label: 'TO START' },
    { id: 'wok', label: 'FROM THE WOK' },
    { id: 'roast', label: 'FROM THE ROAST' },
    { id: 'noodles', label: 'NOODLES & RICE' },
    { id: 'sweet', label: 'SOMETHING SWEET' }
  ],

  tableDishes: [
    { id: 'xlb', category: 'start', name: 'Truffle Xiao Long Bao', price: 595, veg: false, image: 'assets/dish-xlb.png', description: 'Six soup dumplings, eighteen pleats each, a shaving of black truffle.' },
    { id: 'wontons', category: 'start', name: 'Red Oil Wontons', price: 475, veg: false, image: 'assets/dish-wontons.png', description: 'Silky pork wontons in Sichuan chilli oil and black vinegar, crushed peanuts.' },
    { id: 'springrolls', category: 'start', name: 'Crispy Spring Rolls', price: 345, veg: true, image: 'assets/dish-wontons.png', description: 'Golden rolls of cabbage, carrot and glass noodles with sweet chilli dip.' },
    { id: 'hargow', category: 'start', name: 'Prawn Har Gow', price: 495, veg: false, image: 'assets/dish-xlb.png', description: 'Translucent crystal-skin dumplings filled with whole prawn and bamboo shoot.' },

    { id: 'kungpao', category: 'wok', name: 'Kung Pao Prawns', price: 895, veg: false, image: 'assets/dish-kungpao.png', description: 'Tiger prawns tossed at full flame with dried chillies, cashews and Sichuan pepper.' },
    { id: 'greens', category: 'wok', name: 'Charred Pak Choi', price: 445, veg: true, image: 'assets/dish-greens.png', description: 'Fire-tossed baby pak choi, wok-charred edges, crispy golden garlic.' },
    { id: 'mapotofu', category: 'wok', name: 'Sichuan Mapo Tofu', price: 525, veg: true, image: 'assets/dish-wontons.png', description: 'Silken tofu simmered in fermented broad bean paste, chilli oil and scallions.' },

    { id: 'duck', category: 'roast', name: 'Cantonese Roast Duck', price: 1295, veg: false, image: 'assets/dish-duck.png', description: 'Mahogany lacquered skin carved to order with plum sauce and cucumber batons.' },
    { id: 'charsiu', category: 'roast', name: 'Honey Char Siu Pork', price: 795, veg: false, image: 'assets/dish-duck.png', description: 'Caramelized five-spice roasted pork belly glazed in wildflower honey and soy.' },

    { id: 'dandan', category: 'noodles', name: 'Dan Dan Noodles', price: 545, veg: false, image: 'assets/dish-dandan.png', description: 'Noodles in red chilli-sesame sauce with crispy minced chicken and peanuts.' },
    { id: 'friedrice', category: 'noodles', name: 'Prawn XO Fried Rice', price: 645, veg: false, image: 'assets/dish-friedrice.png', description: 'Smoky golden jasmine rice, egg ribbons, prawns and house XO sauce.' },

    { id: 'mango', category: 'sweet', name: 'Mango Pomelo Sago', price: 395, veg: true, image: 'assets/dish-mango.png', description: 'Bright Alphonso mango cream, sago pearls, fresh mango cubes and mint.' },
    { id: 'pudding', category: 'sweet', name: 'Jasmine Coconut Pudding', price: 365, veg: true, image: 'assets/dish-mango.png', description: 'Chilled coconut-jasmine custard topped with toasted sesame crumble.' }
  ],

  combos: [
    {
      id: 'dimsum-box',
      tag: "CHEF'S PICK",
      station: 'STEAMER',
      title: 'DIM SUM PARTY BOX',
      subtitle: '4 baskets · 2 teas · for 2',
      rating: '4.9',
      reviews: '3.8K',
      oldPrice: 2180,
      price: 1690,
      save: 490,
      image: 'assets/combo-dimsum.png'
    },
    {
      id: 'duck-feast',
      tag: 'SIGNATURE',
      station: 'ROAST',
      title: 'ROAST DUCK FEAST',
      subtitle: 'Half duck · fried rice · 2 cocktails',
      rating: '4.9',
      reviews: '2.1K',
      oldPrice: 3450,
      price: 2750,
      save: 700,
      image: 'assets/combo-duck.png'
    },
    {
      id: 'wok-spritz',
      tag: 'DATE NIGHT',
      station: 'WOK',
      title: 'WOK & SPRITZ FOR TWO',
      subtitle: '2 wok mains · noodles · 2 spritz',
      rating: '4.8',
      reviews: '1.6K',
      oldPrice: 2690,
      price: 2190,
      save: 500,
      image: 'assets/combo-wok.png'
    },
    {
      id: 'sunset-six',
      tag: 'GROUP',
      station: 'SHARING',
      title: 'SUNSET TABLE FOR SIX',
      subtitle: 'Hotpot · 6 mains · pitcher',
      rating: '5.0',
      reviews: '940',
      oldPrice: 8900,
      price: 6990,
      save: 1910,
      image: 'assets/combo-sunset.png'
    }
  ],

  diningStrips: [
    { id: 'roast-duck', label: 'ROAST DUCK', title: 'Roast Duck', subtitle: '48-hour air-dried & glazed', image: 'assets/combo-duck.png' },
    { id: 'dim-sum', label: 'DIM SUM', title: 'Dim Sum', subtitle: 'Hand-pleated every morning', image: 'assets/combo-dimsum.png', defaultOpen: true },
    { id: 'wok-station', label: 'WOK STATION', title: 'Wok Station', subtitle: '400°C live carbon steel flame', image: 'assets/combo-wok.png' },
    { id: 'hand-pulled', label: 'HAND-PULLED', title: 'Hand-Pulled', subtitle: 'Wheat noodles pulled to order', image: 'assets/strip-noodles.jpg' },
    { id: 'oolong-service', label: 'OOLONG SERVICE', title: 'Oolong Service', subtitle: 'High-mountain Taiwanese leaves', image: 'assets/strip-tea.png' },
    { id: 'sichuan-pantry', label: 'SICHUAN PANTRY', title: 'Sichuan Pantry', subtitle: 'House chilli oils & aged soy', image: 'assets/strip-pantry.png' },
    { id: 'dumpling-bar', label: 'DUMPLING BAR', title: 'Dumpling Bar', subtitle: 'Counter seats facing steam', image: 'assets/strip-dumpling.jpg' },
    { id: 'the-bar', label: 'THE BAR', title: 'The Bar', subtitle: 'Botanical infusions by the sea', image: 'assets/cocktail-negroni.png' },
    { id: 'long-tables', label: 'LONG TABLES', title: 'Long Tables', subtitle: 'Feasts built for sharing', image: 'assets/combo-sunset.png' }
  ],

  cocktails: [
    { num: '01', name: 'LYCHEE SPRITZ', price: 650, notes: 'Fresh lychee · prosecco · yuzu mist', image: 'assets/cocktail-spritz.png' },
    { num: '02', name: 'NEON SOUR', price: 725, notes: 'Hibiscus gin · calamansi · egg white', image: 'assets/cocktail-neonsour.png' },
    { num: '03', name: 'JASMINE NEGRONI', price: 750, notes: 'Jasmine tea gin · Campari · vermouth', image: 'assets/cocktail-negroni.png' },
    { num: '04', name: 'OOLONG FASHIONED', price: 795, notes: 'Smoked bourbon · roasted oolong · bitters', image: 'assets/cocktail-fashioned.png' },
    { num: '05', name: 'YUZU SUNSET', price: 695, notes: 'Tequila · yuzu · blood orange · chilli salt', image: 'assets/cocktail-yuzu.png' },
    { num: '06', name: 'SICHUAN MARGARITA', price: 725, notes: 'Mezcal · Sichuan peppercorn · lime', image: 'assets/cocktail-neonsour.png' },
    { num: '07', name: 'PANDAN COLADA', price: 675, notes: 'White rum · pandan · toasted coconut', image: 'assets/cocktail-spritz.png' },
    { num: '08', name: 'BLACK SESAME MARTINI', price: 785, notes: 'Vodka · roasted sesame · cold brew', image: 'assets/cocktail-fashioned.png' }
  ],

  offers: [
    {
      id: 'dimsum-brunch',
      scriptTop: 'Hand-folded',
      titleMain: 'DIM SUM',
      titleSub: 'BRUNCH FEAST',
      schedule: 'Saturday & Sunday',
      badgeTop: 'UP TO',
      badgeMid: 'SAVE 30%',
      badgeBot: 'OFF',
      footnote: '24/7 Home delivery',
      cta: 'ORDER NOW',
      dishImage: 'assets/dish-xlb.png'
    },
    {
      id: 'happy-hour',
      scriptTop: 'By the sea',
      titleMain: 'GOLDEN',
      titleSub: 'HAPPY HOUR',
      schedule: 'Tue – Fri · 5 PM to 7:30 PM',
      badgeTop: '2 FOR 1',
      badgeMid: 'COCKTAILS',
      badgeBot: 'AT BAR',
      footnote: 'Sunset deck & counter',
      cta: 'BOOK SEAT',
      dishImage: 'assets/dish-kungpao.png'
    },
    {
      id: 'roast-sunday',
      scriptTop: 'Chef special',
      titleMain: 'ROAST',
      titleSub: 'SUNDAY TABLE',
      schedule: 'Every Sunday · From 6 PM',
      badgeTop: 'INCLUDES',
      badgeMid: 'FREE TEA',
      badgeBot: 'PAIRING',
      footnote: 'Pre-order recommended',
      cta: 'RESERVE NOW',
      dishImage: 'assets/dish-duck.png'
    },
    {
      id: 'late-wontons',
      scriptTop: 'After 10 PM',
      titleMain: 'MIDNIGHT',
      titleSub: 'NOODLE CLUB',
      schedule: 'Friday & Saturday Nights',
      badgeTop: 'FLAT',
      badgeMid: '20% OFF',
      badgeBot: 'SUPPER',
      footnote: 'With any signature cocktail',
      cta: 'SEE MENU',
      dishImage: 'assets/dish-dandan.png'
    }
  ],

  menuBook: {
    chapters: [
      { id: 'cover', label: 'COVER' },
      { id: 'dimsum', label: 'DIM SUM' },
      { id: 'wok', label: 'FROM THE WOK' },
      { id: 'roast', label: 'ROAST' },
      { id: 'noodles', label: 'NOODLES & RICE' },
      { id: 'bar', label: 'BAR & TEA' },
      { id: 'tasting', label: 'TASTING' }
    ],
    spreads: [
      {
        chapterId: 'dimsum',
        leftPageNum: '02',
        rightPageNum: '03',
        leftTitle: 'WELCOME TO',
        leftHighlight: 'SUVAI',
        leftChinese: '镬气',
        leftImage: 'assets/combo-dimsum.png',
        leftIntro: 'Wok hei is the smoky breath a seasoned wok gives food only at full fire. Everything on these pages is cooked for it: fast, hot, and to order.',
        toc: [
          { ch: '点心', label: 'Dim Sum', page: '03' },
          { ch: '镬炒', label: 'From the Wok', page: '05' },
          { ch: '烧味', label: 'Roast', page: '07' },
          { ch: '面饭', label: 'Noodles & Rice', page: '09' },
          { ch: '茶酒', label: 'Bar & Tea', page: '11' }
        ],
        chapterNum: 'CHAPTER I',
        chapterTitle: 'DIM SUM',
        chapterChinese: '点心',
        chapterSeal: '点',
        chapterTagline: 'Folded by hand every morning, steamed to order',
        items: [
          { name: 'Truffle Xiao Long Bao', desc: 'Soup dumplings, black truffle, ginger vinegar', price: 595, veg: false },
          { name: 'Crystal Prawn Har Gow', desc: 'Translucent wheat-starch skin, bamboo shoot', price: 545, veg: false },
          { name: 'Red Oil Wontons', desc: 'Pork & chive, Sichuan chilli oil, black vinegar', price: 475, veg: false },
          { name: 'Golden Pot Stickers', desc: 'Pan-crisped, lacy base, sesame soy dip', price: 445, veg: false },
          { name: 'Jade Spinach Dumplings', desc: 'Water chestnut, shiitake, glass noodle', price: 425, veg: true }
        ]
      },
      {
        chapterId: 'wok',
        leftPageNum: '04',
        rightPageNum: '05',
        leftTitle: 'AT 400°C',
        leftHighlight: 'WOK HEI',
        leftChinese: '镬炒',
        leftImage: 'assets/combo-wok.png',
        leftIntro: 'Carbon steel over roaring jet burners. Sauces caramelise in seconds while vegetables hold their crisp coastal snap.',
        toc: [
          { ch: '虾', label: 'Kung Pao Prawns', page: '05' },
          { ch: '菜', label: 'Charred Pak Choi', page: '05' },
          { ch: '牛', label: 'Black Pepper Tenderloin', page: '05' }
        ],
        chapterNum: 'CHAPTER II',
        chapterTitle: 'FROM THE WOK',
        chapterChinese: '镬炒',
        chapterSeal: '炒',
        chapterTagline: 'Blistered over high flame with house fermented sauces',
        items: [
          { name: 'Kung Pao Prawns', desc: 'Tiger prawns, dried chillies, roasted cashews', price: 895, veg: false },
          { name: 'Charred Pak Choi', desc: 'Baby bok choy, crispy fried garlic, dried chilli', price: 445, veg: true },
          { name: 'Black Pepper Tenderloin', desc: 'Crushed Sarawak pepper, shallots, aged soy', price: 945, veg: false },
          { name: 'Sichuan Mapo Tofu', desc: 'Silken tofu, fermented broad bean, numbing oil', price: 525, veg: true },
          { name: 'Crispy Lotus Stem', desc: 'Honey-chilli glaze, toasted sesame, spring onion', price: 465, veg: true }
        ]
      },
      {
        chapterId: 'roast',
        leftPageNum: '06',
        rightPageNum: '07',
        leftTitle: 'LACQUERED',
        leftHighlight: 'ROASTERY',
        leftChinese: '烧味',
        leftImage: 'assets/combo-duck.png',
        leftIntro: 'Air-dried for 48 hours in sea air, brushed with maltose and five-spice, then roasted crisp in small evening batches.',
        toc: [
          { ch: '鸭', label: 'Cantonese Roast Duck', page: '07' },
          { ch: '叉', label: 'Honey Char Siu', page: '07' }
        ],
        chapterNum: 'CHAPTER III',
        chapterTitle: 'ROAST',
        chapterChinese: '烧味',
        chapterSeal: '烧',
        chapterTagline: 'Carved tableside with warm plum and mustard',
        items: [
          { name: 'Cantonese Roast Duck', desc: 'Mahogany skin, plum sauce, cucumber, scallion', price: 1295, veg: false },
          { name: 'Crispy Aromatic Duck', desc: 'Whole-table service, Mandarin pancakes, hoisin', price: 1450, veg: false },
          { name: 'Honey Char Siu Pork', desc: 'Caramelized pork belly, wildflower honey glaze', price: 795, veg: false },
          { name: 'Five-Spice Crispy Tofu', desc: 'Roast-style lacquered skin, ginger scallion oil', price: 515, veg: true }
        ]
      },
      {
        chapterId: 'noodles',
        leftPageNum: '08',
        rightPageNum: '09',
        leftTitle: 'PULLED &',
        leftHighlight: 'SMOKED',
        leftChinese: '面饭',
        leftImage: 'assets/strip-noodles.jpg',
        leftIntro: 'Wheat dough rested overnight and pulled by hand. Jasmine rice cooked dry so every grain kisses the seasoned wok.',
        toc: [
          { ch: '面', label: 'Dan Dan Noodles', page: '09' },
          { ch: '饭', label: 'Prawn XO Fried Rice', page: '09' }
        ],
        chapterNum: 'CHAPTER IV',
        chapterTitle: 'NOODLES & RICE',
        chapterChinese: '面饭',
        chapterSeal: '面',
        chapterTagline: 'Comforting bowls built for the centre of the table',
        items: [
          { name: 'Dan Dan Noodles', desc: 'Chilli-sesame sauce, crispy chicken, peanuts', price: 545, veg: false },
          { name: 'Prawn XO Fried Rice', desc: 'Smoky jasmine rice, tiger prawns, house XO', price: 645, veg: false },
          { name: 'Wok-Tossed Hakka Noodles', desc: 'Shiitake, charred cabbage, dark soy, scallion', price: 465, veg: true },
          { name: 'Burnt Garlic Veg Rice', desc: 'Golden garlic chips, edamame, baby corn', price: 445, veg: true }
        ]
      },
      {
        chapterId: 'bar',
        leftPageNum: '10',
        rightPageNum: '11',
        leftTitle: 'SEAFRONT',
        leftHighlight: 'BAR & TEA',
        leftChinese: '茶酒',
        leftImage: 'assets/cocktail-negroni.png',
        leftIntro: 'Oolong infusions, yuzu distillates, and coastal botanicals poured beside loose-leaf Gongfu tea service.',
        toc: [
          { ch: '酒', label: 'Signature Cocktails', page: '11' },
          { ch: '茶', label: 'Oolong Tea Pots', page: '11' }
        ],
        chapterNum: 'CHAPTER V',
        chapterTitle: 'BAR & TEA',
        chapterChinese: '茶酒',
        chapterSeal: '茶',
        chapterTagline: 'Tea-infused spirits and single-origin mountain leaves',
        items: [
          { name: 'Jasmine Negroni', desc: 'Jasmine-infused gin, Campari, sweet vermouth', price: 750, veg: true },
          { name: 'Oolong Old Fashioned', desc: 'Smoked bourbon, roasted tieguanyin, orange', price: 795, veg: true },
          { name: 'Yuzu Sunset', desc: 'Reposado tequila, Japanese yuzu, chilli salt rim', price: 695, veg: true },
          { name: 'High Mountain Alishan Pot', desc: 'Floral Taiwanese oolong, 3 gongfu infusions', price: 385, veg: true }
        ]
      },
      {
        chapterId: 'tasting',
        leftPageNum: '12',
        rightPageNum: '13',
        leftTitle: "CHEF'S",
        leftHighlight: 'TASTING',
        leftChinese: '盛宴',
        leftImage: 'assets/combo-sunset.png',
        leftIntro: 'Leave the evening to the kitchen. Seven courses paced from delicate steamed dim sum to roaring wok plates and chilled mango.',
        toc: [
          { ch: '宴', label: 'Coastal Tasting (7 Courses)', page: '13' },
          { ch: '甜', label: 'Mango Pomelo Sago', page: '13' }
        ],
        chapterNum: 'CHAPTER VI',
        chapterTitle: 'TASTING & SWEETS',
        chapterChinese: '盛宴',
        chapterSeal: '宴',
        chapterTagline: 'Available nightly for two or more guests',
        items: [
          { name: 'Coastal Chef Tasting', desc: '7 courses · dim sum, roast duck, wok & dessert', price: 2495, veg: false },
          { name: 'Garden Botanical Tasting', desc: '7 plant-forward courses with oolong pairing', price: 2150, veg: true },
          { name: 'Mango Pomelo Sago', desc: 'Alphonso mango cream, sago pearls, fresh mint', price: 395, veg: true },
          { name: 'Jasmine Coconut Pudding', desc: 'Chilled custard with toasted sesame crumble', price: 365, veg: true }
        ]
      }
    ]
  },

  barNights: [
    {
      id: 'ladies-night',
      badge: 'LADIES NIGHT',
      title: 'BITES & BUBBLES',
      when: 'WEDNESDAY · 7 PM',
      description: 'Complimentary lychee spritzes and hand-folded dim sum trays on the Sunset Deck.',
      image: 'assets/cocktail-spritz.png'
    },
    {
      id: 'red-room',
      badge: 'THE LOUNGE',
      title: 'RED ROOM',
      when: 'THURSDAY · 8 PM',
      description: 'Deep vinyl sets, smoked oolong old fashioneds, and candlelit lounge booths.',
      image: 'assets/cocktail-negroni.png'
    },
    {
      id: 'sichuan-rita',
      badge: 'SIGNATURE',
      title: 'SICHUAN RITA',
      when: 'SIGNATURE',
      description: 'Blood orange, chilli salt rim, a sprig of fire.',
      image: 'assets/cocktail-yuzu.png',
      defaultOpen: true
    },
    {
      id: 'late-night',
      badge: 'WEEKENDS',
      title: 'LATE NIGHT',
      when: 'SAT & SUN · 10 PM',
      description: 'Midnight wok noodles, red oil wontons, and acoustic coastal sessions till late.',
      image: 'assets/combo-sunset.png'
    },
    {
      id: 'neon-fridays',
      badge: 'FRIDAY',
      title: 'NEON FRIDAYS',
      when: 'FRIDAY · 9 PM',
      description: 'Resident DJ, neon sour towers, and live wok fire visible from every bar stool.',
      image: 'assets/cocktail-neonsour.png'
    },
    {
      id: 'sunset-sessions',
      badge: 'GOLDEN HOUR',
      title: 'SUNSET SESSIONS',
      when: 'TUE–SUN · 5:45 PM',
      description: 'Ocean-facing terrace seating with chilled yuzu spritzes as the tide rolls in.',
      image: 'assets/cocktail-fashioned.png'
    }
  ],

  seatZones: [
    {
      id: 'bar-counter',
      name: 'Bar counter',
      capacity: '1–4 guests',
      note: 'Front-row views of cocktail craft & wok flames',
      image: 'assets/cocktail-negroni.png'
    },
    {
      id: 'terrace',
      name: 'Terrace',
      capacity: '2–8 guests',
      note: 'Open-air sea breeze beneath warm lanterns',
      image: 'assets/combo-sunset.png'
    },
    {
      id: 'lounge',
      name: 'Lounge',
      capacity: '2–6 guests',
      note: 'Velvet crimson booths beside the vinyl bar',
      image: 'assets/cocktail-fashioned.png'
    },
    {
      id: 'sunset-deck',
      name: 'Sunset deck',
      capacity: '2–12 guests',
      note: 'Shoreline edge tables with panoramic ocean glow',
      image: 'assets/cocktail-yuzu.png'
    }
  ]
};
