/* Catálogo completo de Bull Wings Rooftop (precios en COP). */
const SPECIAL_SAUCES = ["BBQ Sweet", "BBQ Chipotle", "BBQ Hot", "Mostaza Honey", "Teriyaki"];
const PREMIUM_DIPS = ["Queso Cheddar", "Crema & Especias", "Mayo Ajo", "Guacamole"];

const MENU_CATEGORIES = [
  {
    id: "entradas",
    name: "Entradas",
    img: "assets/hl-nachos.jpg",
    items: [
      {
        id: "nachos",
        img: "assets/products/nachos.jpg",
        name: "Nachos",
        price: 19000,
        desc: "Nachos para dos personas con dips de la casa.",
        sauces: []
      }
    ]
  },
  {
    id: "ribs",
    name: "Ribs St. Louis",
    img: "assets/order-ribs.jpg",
    items: [
      {
        id: "ribs-medium",
        img: "assets/order-ribs.jpg",
        name: "Combo Medium Ribs St. Louis",
        price: 42800,
        desc: "6 Ribs St. Louis + 1 salsa especial + cono mediano de Papas Belgas + 1 aderezo premium.",
        sauces: SPECIAL_SAUCES, dipLabel: "Elige un aderezo", dips: PREMIUM_DIPS
      },
      {
        id: "ribs-perfecto",
        img: "assets/products/ribs-perfecto.jpg",
        name: "Combo Perfecto Ribs St. Louis",
        price: 47800,
        desc: "8 Ribs St. Louis + 1 salsa especial + cono mediano de Papas Belgas + 1 aderezo premium.",
        sauces: SPECIAL_SAUCES, dipLabel: "Elige un aderezo", dips: PREMIUM_DIPS
      }
    ]
  },
  {
    id: "wings",
    name: "American Wings",
    img: "assets/hl-wings.jpg",
    items: [
      {
        id: "wings-medium",
        img: "assets/hl-wings.jpg",
        name: "Combo Medium American Wings",
        price: 31800,
        desc: "6 American Wings + 1 salsa especial + cono mediano de Papas Belgas + 1 aderezo premium.",
        sauces: SPECIAL_SAUCES, dipLabel: "Elige un aderezo", dips: PREMIUM_DIPS
      },
      {
        id: "wings-perfecto",
        img: "assets/products/wings-perfecto.jpg",
        name: "Combo Perfecto American Wings",
        price: 36800,
        desc: "8 American Wings + 1 salsa especial + cono mediano de Papas Belgas + 1 aderezo premium.",
        sauces: SPECIAL_SAUCES, dipLabel: "Elige un aderezo", dips: PREMIUM_DIPS
      }
    ]
  },
  {
    id: "pechugas",
    name: "Pechugas Apanadas",
    img: "assets/order-pechugas.jpg",
    items: [
      {
        id: "pechugas-medium",
        img: "assets/order-pechugas.jpg",
        name: "Combo Medium Pechugas Apanadas",
        price: 39800,
        desc: "6 pechugas apanadas americanas + 1 salsa especial + cono mediano de Papas Belgas + 1 aderezo premium.",
        sauces: SPECIAL_SAUCES, dipLabel: "Elige un aderezo", dips: PREMIUM_DIPS
      },
      {
        id: "pechugas-perfecto",
        img: "assets/products/pechugas-perfecto.jpg",
        name: "Combo Perfecto Pechugas Apanadas",
        price: 44800,
        desc: "8 pechugas apanadas americanas + 1 salsa especial + cono mediano de Papas Belgas + 1 aderezo premium.",
        sauces: SPECIAL_SAUCES, dipLabel: "Elige un aderezo", dips: PREMIUM_DIPS
      }
    ]
  },
  {
    id: "hamburguesas",
    name: "Hamburguesas",
    img: "assets/order-burger.jpg",
    items: [
      {
        id: "burger-cheese",
        img: "assets/products/burger-cheese.jpg",
        name: "Combo Cheese & Bacon",
        price: 38800,
        desc: "Pan de ajonjolí, 170 g de carne 100% brangus, queso cheddar, tocineta, lechuga, tomate, cono mediano de Papas Belgas + 1 aderezo premium.",
        sauces: [],
        dipLabel: "Elige un aderezo",
        dips: PREMIUM_DIPS
      },
      {
        id: "burger-argentina",
        img: "assets/products/burger-argentina.jpg",
        name: "Combo Argentina",
        price: 36800,
        desc: "Pan de ajonjolí, carne mezclada 50% brangus / 50% chorizo argentino, queso mozzarella, lechuga, tomate, chimichurri, cono mediano de Papas Belgas + 1 aderezo premium.",
        sauces: [],
        dipLabel: "Elige un aderezo",
        dips: PREMIUM_DIPS
      },
      {
        id: "burger-chicken",
        img: "assets/products/burger-chicken.jpg",
        name: "Combo Chicken Burguer",
        price: 34800,
        desc: "Pan de ajonjolí, 170 g de pechuga de pollo apanada, queso mozzarella, lechuga, tomate, crema y especias, cono mediano de Papas Belgas + 1 aderezo premium.",
        sauces: [],
        dipLabel: "Elige un aderezo",
        dips: PREMIUM_DIPS
      }
    ]
  },
  {
    id: "compartir",
    name: "Para Compartir",
    img: "assets/hl-wings.jpg",
    items: [
      {
        id: "parceros-wings",
        img: "assets/products/parceros-wings.jpg",
        name: "Combo Parceros American Wings",
        price: 69800,
        desc: "18 American Wings + 2 salsas especiales + cono grande de Papas Belgas + 2 aderezos premium. Para 2 parceros.",
        sauces: SPECIAL_SAUCES, dipLabel: "Elige un aderezo", dips: PREMIUM_DIPS
      },
      {
        id: "parceros-pechugas",
        img: "assets/products/parceros-pechugas.jpg",
        name: "Combo Parceros Pechugas & American Wings",
        price: 78800,
        desc: "9 pechugas apanadas + 9 American Wings + 2 salsas especiales + cono grande de Papas Belgas + 2 aderezos premium. Para 2 parceros.",
        sauces: SPECIAL_SAUCES, dipLabel: "Elige un aderezo", dips: PREMIUM_DIPS
      },
      {
        id: "parceros-ribs",
        img: "assets/products/parceros-ribs.jpg",
        name: "Combo Parceros Ribs & American Wings",
        price: 84800,
        desc: "9 Ribs St. Louis + 9 American Wings + 2 salsas especiales + cono grande de Papas Belgas + 2 aderezos premium. Para 2 parceros.",
        sauces: SPECIAL_SAUCES, dipLabel: "Elige un aderezo", dips: PREMIUM_DIPS
      },
      {
        id: "futbol-wings",
        img: "assets/products/futbol-wings.jpg",
        name: "Combo Fútbol & Amigos Wings Lovers",
        price: 102800,
        desc: "24 American Wings + 3 salsas especiales + cono grande de Papas Belgas + 2 aderezos premium. Para 3 amigos.",
        sauces: SPECIAL_SAUCES, dipLabel: "Elige un aderezo", dips: PREMIUM_DIPS
      },
      {
        id: "futbol-mix",
        img: "assets/products/futbol-mix.jpg",
        name: "Combo Fútbol & Amigos Mix",
        price: 118000,
        desc: "8 American Wings + 8 Ribs St. Louis + 8 pechugas apanadas + 3 salsas especiales + cono grande de Papas Belgas + 2 aderezos premium. Para 3 amigos.",
        sauces: SPECIAL_SAUCES, dipLabel: "Elige un aderezo", dips: PREMIUM_DIPS
      },
      {
        id: "big-parche",
        img: "assets/products/big-parche.jpg",
        name: "Combo Big Wings Parche",
        price: 179800,
        desc: "44 American Wings + 3 salsas especiales + 2 conos grandes de Papas Belgas + 2 aderezos premium. Para 5 o 6 amigos.",
        sauces: SPECIAL_SAUCES, dipLabel: "Elige un aderezo", dips: PREMIUM_DIPS
      },
      {
        id: "fiesta",
        img: "assets/products/fiesta.jpg",
        name: "Combo Fiesta",
        price: 289800,
        desc: "72 American Wings + 4 salsas especiales + 3 conos grandes de Papas Belgas + 3 aderezos premium. Para 9 o 10 amigos.",
        sauces: SPECIAL_SAUCES, dipLabel: "Elige un aderezo", dips: PREMIUM_DIPS
      }
    ]
  },
  {
    id: "papas",
    name: "Papas Belgas",
    img: "assets/order-papas.jpg",
    items: [
      {
        id: "papas-gold",
        img: "assets/products/papas-gold.jpg",
        name: "Papas Belgas Gold",
        price: 1900,
        desc: "Porción individual de papas belgas artesanales con aderezo gourmet.",
        sauces: [],
        dipLabel: "Elige un aderezo",
        dips: PREMIUM_DIPS
      },
      {
        id: "cono-mediano",
        img: "assets/products/cono-mediano.jpg",
        name: "Cono Mediano Papas Belgas",
        price: 9900,
        desc: "Cono mediano de Papas Belgas + 1 aderezo premium.",
        sauces: [],
        dipLabel: "Elige un aderezo",
        dips: PREMIUM_DIPS
      },
      {
        id: "cono-grande",
        img: "assets/products/cono-grande.jpg",
        name: "Cono Grande Papas Belgas",
        price: 11900,
        desc: "Cono grande de Papas Belgas + 1 aderezo premium.",
        sauces: [],
        dipLabel: "Elige un aderezo",
        dips: PREMIUM_DIPS
      },
      {
        id: "papas-salchicha",
        img: "assets/products/papas-salchicha.jpg",
        name: "Combo Papas Gold Salchicha Americana",
        price: 17800,
        desc: "Cono grande de Papas Belgas + salchicha tipo americana + 1 aderezo premium.",
        sauces: [],
        dipLabel: "Elige un aderezo",
        dips: PREMIUM_DIPS
      },
      {
        id: "papas-chori",
        img: "assets/products/papas-chori.jpg",
        name: "Combo Papas Gold Chori",
        price: 17800,
        desc: "Cono grande de Papas Belgas + chori + 1 aderezo premium.",
        sauces: [],
        dipLabel: "Elige un aderezo",
        dips: PREMIUM_DIPS
      },
      {
        id: "papas-nuggets",
        img: "assets/products/papas-nuggets.jpg",
        name: "Combo Papas Gold Nuggets Pechugas",
        price: 17800,
        desc: "Cono grande de Papas Belgas + nuggets de pechuga + 1 aderezo premium.",
        sauces: [],
        dipLabel: "Elige un aderezo",
        dips: PREMIUM_DIPS
      },
      {
        id: "box-americana",
        img: "assets/products/box-americana.jpg",
        name: "Papas Box Americana",
        price: 22800,
        desc: "Box de Papas Belgas bañadas en queso cheddar, tocineta y salchicha tipo americana.",
        sauces: []
      },
      {
        id: "box-ranchera",
        img: "assets/products/box-ranchera.jpg",
        name: "Papas Box Ranchera",
        price: 22800,
        desc: "Box de Papas Belgas bañadas en crema y especias, tocineta y salchicha ranchera.",
        sauces: []
      },
      {
        id: "box-argentina",
        img: "assets/products/box-argentina.jpg",
        name: "Papas Box Argentina",
        price: 22800,
        desc: "Box de Papas Belgas con mayo ajo, chorizo argentino y chimichurri.",
        sauces: []
      },
      {
        id: "box-mexicana",
        img: "assets/products/box-mexicana.jpg",
        name: "Papas Box Mexicana",
        price: 22800,
        desc: "Box de Papas Belgas con guacamole especial, pechugas apanadas mexicanas y queso mozzarella.",
        sauces: []
      }
    ]
  },
  {
    id: "bebidas",
    name: "Bebidas",
    img: "assets/hl-michelada.jpg",
    items: [
      { id: "coronita", name: "Coronita", price: 8000, desc: "Cerveza.", sauces: [] },
      { id: "budweiser", name: "Budweiser", price: 9000, desc: "Cerveza.", sauces: [] },
      { id: "heineken", name: "Heineken", price: 12000, desc: "Cerveza.", sauces: [] },
      { id: "corona", name: "Corona", price: 12000, desc: "Cerveza.", sauces: [] },
      { id: "smirnoff", name: "Smirnoff", price: 16000, desc: "Cerveza.", sauces: [] },
      { id: "granizado", name: "Granizado", price: 13000, desc: "Sabores: fresa, cereza, sandía, coco o manzana verde. Indica el sabor en la nota.", sauces: [] },
      { id: "cerveza-saborizada", name: "Cerveza Saborizada", price: 20000, desc: "Sabores: fresa, cereza, sandía, coco o manzana verde. Indica el sabor en la nota.", sauces: [] },
      { id: "jugo", name: "Jugo", price: 10800, desc: "Fresa o mango.", sauces: [] },
      { id: "coca-250", name: "CocaCola 250", price: 5000, desc: "Bebida.", sauces: [] },
      { id: "coca-go", name: "CocaCola Go Pak", price: 8000, desc: "Bebida.", sauces: [] },
      { id: "beer-bud", name: "Beer Cóctel con Budweiser", price: 20000, desc: "Cóctel de cerveza.", sauces: [] },
      { id: "beer-coronita", name: "Beer Cóctel con Coronita", price: 23000, desc: "Cóctel de cerveza.", sauces: [] },
      { id: "beer-heineken", name: "Beer Cóctel con Heineken", price: 23000, desc: "Cóctel de cerveza.", sauces: [] },
      { id: "beer-smirnoff", name: "Beer Cóctel con Smirnoff", price: 27000, desc: "Cóctel de cerveza.", sauces: [] },
      { id: "soda", name: "Soda Saborizada", price: 15000, desc: "Sabores: fresa, cereza, sandía, coco o manzana verde. Indica el sabor en la nota.", sauces: [] },
      { id: "limonada", name: "Limonada", price: 12000, desc: "Sabores: fresa, cereza, sandía, coco o manzana verde. Indica el sabor en la nota.", sauces: [] }
    ]
  },
  {
    id: "cocteles",
    name: "Cócteles 2x1",
    img: "assets/hl-cocktail.jpg",
    items: [
      { id: "mojito", name: "Mojito", price: 60000, desc: "Cóctel especial 2x1.", sauces: [] },
      { id: "cuba-libre", name: "Cuba Libre", price: 60000, desc: "Cóctel especial 2x1.", sauces: [] },
      { id: "daiquiri", name: "Daiquiri", price: 60000, desc: "Cóctel especial 2x1.", sauces: [] },
      { id: "tequila-sunrise", name: "Tequila Sunrise", price: 60000, desc: "Cóctel especial 2x1.", sauces: [] },
      { id: "margarita", name: "Margarita", price: 60000, desc: "Cóctel especial 2x1.", sauces: [] },
      { id: "mosco-mule", name: "Mosco Mule", price: 60000, desc: "Cóctel especial 2x1.", sauces: [] },
      { id: "blue-lagoon", name: "Blue Lagoon", price: 60000, desc: "Cóctel especial 2x1.", sauces: [] },
      { id: "gin-tonic", name: "Gin-Tonic", price: 60000, desc: "Cóctel especial 2x1.", sauces: [] },
      { id: "gin-fizz", name: "Gin-Fizz", price: 60000, desc: "Cóctel especial 2x1.", sauces: [] },
      { id: "tom-collins", name: "Tom Collins", price: 60000, desc: "Cóctel especial 2x1.", sauces: [] },
      { id: "new-york", name: "New York", price: 70000, desc: "Cóctel de autor 2x1.", sauces: [] },
      { id: "miami-vibes", name: "Miami Vibes", price: 70000, desc: "Cóctel de autor 2x1.", sauces: [] },
      { id: "california-nights", name: "California Nights", price: 70000, desc: "Cóctel de autor 2x1.", sauces: [] },
      { id: "centella-boston", name: "Centella de Boston", price: 70000, desc: "Cóctel de autor 2x1.", sauces: [] }
    ]
  },
  {
    id: "licores",
    name: "Licores",
    img: "assets/order-licores.jpg",
    items: [
      { id: "aguardiente-media", name: "Media Aguardiente", price: 65000, desc: "Rojo o verde. Indica en la nota.", sauces: [] },
      { id: "aguardiente-litro", name: "Litro Aguardiente", price: 115000, desc: "Rojo o verde. Indica en la nota.", sauces: [] },
      { id: "ron-media", name: "Media Ron Viejo de Caldas", price: 75000, desc: "Ron.", sauces: [] },
      { id: "ron-botella", name: "Botella Ron Viejo de Caldas", price: 125000, desc: "Ron.", sauces: [] },
      { id: "ron8-media", name: "Media Ron Viejo de Caldas 8 años", price: 103000, desc: "Ron 8 años.", sauces: [] },
      { id: "ron8-botella", name: "Botella Ron Viejo de Caldas 8 años", price: 195000, desc: "Ron 8 años.", sauces: [] },
      { id: "oldparr-media", name: "Media Old Parr", price: 190000, desc: "Whisky.", sauces: [] },
      { id: "oldparr-botella", name: "Botella Old Parr", price: 310000, desc: "Whisky.", sauces: [] }
    ]
  }
];
