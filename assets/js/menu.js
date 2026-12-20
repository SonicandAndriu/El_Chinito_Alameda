/* =====================================================================
   EL CHINITO ALAMEDA — Datos de la carta
   ---------------------------------------------------------------------
   Para cambiar un precio solo edita el número de `price`.
   Para cambiar un plato, edita `name`, `desc` y `img` (foto de referencia).
   Para promociones edita `COMBOS`: `img` (collage), `name`, `desc`,
   `includes`, `price` y `featured` (destacado).
   Los `id` no deben repetirse: el carrito los usa para reconocer platos.
   ===================================================================== */

const RESTAURANT = {
  name: "El Chinito Alameda",
  phone: "51916702348",
  phoneDisplay: "+51 916 702 348",
  address: "Calle 16 N.° 28, Alameda — Santa Anita, Lima",
  maps: "https://maps.app.goo.gl/jJa13iXKRnJbsq8S9"
};

/* ---------- Platos destacados del inicio ---------- */
const FAVORITES = [
  {
    id: "brasa-pollo-entero",
    img: "assets/img/pollo-brasa.jpg",
    kicker: "El clásico de la casa",
    name: "1 Pollo a la brasa",
    desc: "Pollo entero con papas crocantes y ensalada fresca.",
    price: 54
  },
  {
    id: "brasa-mostrazo",
    img: "assets/img/mostrazo.jpg",
    kicker: "Brasa + chaufa",
    name: "Mostrazo",
    desc: "1/4 de pollo a la brasa con arroz chaufa, papas, ensalada y Pepsi de 500 ml.",
    price: 19
  },
  {
    id: "pz-hawaiana",
    img: "assets/img/pizza-hawaiana.jpg",
    kicker: "Del horno a tu mesa",
    name: "Pizza hawaiana",
    desc: "Masa fresca con queso, jamón y piña. Disponible mediana o familiar.",
    price: 22,
    variant: "Mediana"
  }
];

/* ---------- Cabecera de la pestaña de promociones ---------- */
const PROMO_PANEL = {
  icon: "i-tag",
  label: "Ofertas",
  kicker: "Brasa ofertas",
  note: "Medio pollo, pollo y cuarto o dos pollos, siempre con papas y ensalada; algunas incluyen chaufa, chicha o Pepsi."
};

/* ---------- Promociones / combos (Brasa ofertas) ---------- */
const COMBOS = [
  {
    id: "oferta-medio-chaufa",
    name: "1/2 pollo + arroz chaufa",
    tag: "Brasa oferta",
    img: "assets/img/oferta-medio-chaufa.jpg",
    imgAlt: "Oferta 1/2 pollo a la brasa con arroz chaufa, papas fritas y ensalada",
    desc: "Media brasa con arroz chaufa, papas fritas y ensalada fresca.",
    includes: ["1/2 pollo a la brasa", "Arroz chaufa", "Papas fritas", "Ensalada fresca"],
    price: 38
  },
  {
    id: "oferta-medio-chicha",
    name: "1/2 pollo + jarra de chicha",
    tag: "Brasa oferta",
    img: "assets/img/oferta-medio-chicha.jpg",
    imgAlt: "Oferta 1/2 pollo a la brasa con jarra de chicha morada de 1 litro, papas fritas y ensalada",
    desc: "Media brasa con una jarra de chicha morada de 1 litro, papas fritas y ensalada fresca.",
    includes: ["1/2 pollo a la brasa", "Jarra de chicha morada 1 lt", "Papas fritas", "Ensalada fresca"],
    price: 36
  },
  {
    id: "oferta-pollo-cuarto",
    name: "1 pollo + 1/4 de pollo",
    tag: "Brasa oferta",
    img: "assets/img/oferta-pollo-cuarto.jpg",
    imgAlt: "Oferta 1 pollo a la brasa y 1/4 de pollo con papas fritas y ensalada",
    desc: "Un pollo entero a la brasa más un cuarto extra, con papas fritas y ensalada fresca.",
    includes: ["1 pollo a la brasa", "1/4 de pollo", "Papas fritas", "Ensalada fresca"],
    price: 62
  },
  {
    id: "oferta-dos-pollos",
    name: "2 pollos",
    tag: "Brasa oferta",
    img: "assets/img/oferta-dos-pollos.jpg",
    imgAlt: "Oferta 2 pollos a la brasa con arroz chaufa o gaseosa Pepsi 1.5 L, papas fritas y ensalada",
    desc: "Dos pollos a la brasa con arroz chaufa o gaseosa Pepsi de 1.5 L, papas fritas y ensalada fresca.",
    includes: ["2 pollos a la brasa", "Arroz chaufa o Pepsi 1.5 L", "Papas fritas", "Ensalada fresca"],
    price: 92
  }
];

/* ---------- Carta completa ---------- */
const MENU = [
  {
    id: "brasa",
    label: "Pollo a la brasa",
    icon: "i-flame",
    kicker: "Lo clásico",
    note: "Todas las brasas incluyen papas fritas y ensalada fresca.",
    groups: [
      {
        title: "A la brasa",
        items: [
          { id: "brasa-pollo-entero", img: "assets/img/pollo-brasa.jpg", name: "1 Pollo a la brasa", desc: "Pollo entero, papas doradas y ensalada.", price: 54 },
          { id: "brasa-medio", img: "assets/img/brasa-medio.jpg", name: "1/2 Pollo a la brasa", desc: "Media brasa jugosa para dos, papas y ensalada.", price: 32 },
          { id: "brasa-cuarto", img: "assets/img/brasa-cuarto.jpg", name: "1/4 Pollo a la brasa", desc: "Un cuarto bien servido, papas y ensalada.", price: 17 },
          { id: "brasa-cuarto-chicha", img: "assets/img/brasa-cuarto-chicha.jpg", name: "1/4 de pollo + chicha", desc: "Con vaso de chicha morada helada, papas y ensalada.", price: 17.5 }
        ]
      },
      {
        title: "Mostritos",
        items: [
          { id: "brasa-mostrito", img: "assets/img/mostrito.jpg", name: "Mostrito", desc: "1/8 de pollo, arroz chaufa, papas fritas y ensalada.", price: 11.5 },
          { id: "brasa-mostrazo", img: "assets/img/mostrazo.jpg", name: "Mostrazo", desc: "1/4 de pollo, chaufa, papas, ensalada y Pepsi 500 ml.", price: 19 }
        ]
      },
      {
        title: "Selváticos",
        items: [
          { id: "brasa-mostrito-selvatico", img: "assets/img/mostrito-selvatico.jpg", name: "Mostrito selvático", desc: "1/8 de pollo, chaufa, plátano frito y ensalada.", price: 13 },
          { id: "brasa-mostrazo-selvatico", img: "assets/img/mostrazo-selvatico.jpg", name: "Mostrazo selvático", desc: "1/4 de pollo, chaufa, plátano frito y ensalada.", price: 21 },
          { id: "brasa-amazonico", img: "assets/img/chaufa-amazonico.jpg", name: "Chaufa amazónico", desc: "Chaufa con plátano, cecina y el toque de la selva.", price: 18 }
        ]
      }
    ]
  },
  {
    id: "broaster",
    label: "Broaster",
    icon: "i-drumstick",
    kicker: "Crocante por fuera",
    note: "Presas y alitas crocantes para compartir.",
    groups: [
      {
        title: "Presas",
        items: [
          { id: "br-alita", img: "assets/img/broaster-alita.jpg", name: "Alita c/ chaufa", desc: "Presa crocante, chaufa, papas y ensalada.", price: 11 },
          { id: "br-pierna", img: "assets/img/broaster-pierna.jpg", name: "Pierna c/ chaufa", desc: "Presa crocante, chaufa, papas y ensalada.", price: 12 },
          { id: "br-pecho", img: "assets/img/broaster-pecho.jpg", name: "Pecho c/ chaufa", desc: "Presa crocante, chaufa, papas y ensalada.", price: 13 },
          { id: "br-six", img: "assets/img/broaster-six.jpg", name: "6 piezas de broaster", desc: "Con Pepsi 1.5 L, papas y ensalada.", price: 32 }
        ]
      },
      {
        title: "Alitas",
        items: [
          { id: "al-bbq", img: "assets/img/alitas-bbq.jpg", name: "Alitas BBQ", desc: "Glaseadas en BBQ, papas y cremas.", price: 15 },
          { id: "al-acevichadas", img: "assets/img/alitas-acevichadas.jpg", name: "Alitas acevichadas", desc: "Con leche de tigre, papas y cremas.", price: 15 }
        ]
      },
      {
        title: "Salchipapas",
        items: [
          { id: "al-salchi", img: "assets/img/salchipapa-clasica.jpg", name: "Salchipapa clásica", desc: "Papas fritas con salchicha.", price: 8 },
          { id: "al-salchi-especial", img: "assets/img/salchipapa-especial.jpg", name: "Salchipapa especial", desc: "Papas, salchicha, huevo y todos los toppings.", price: 10 }
        ]
      }
    ]
  },
  {
    id: "chifa",
    label: "Chifa",
    icon: "i-wok",
    kicker: "Chaufa al momento",
    note: "Elige tu proteína: pollo, chancho o carne.",
    groups: [
      {
        title: "Chaufa",
        items: [
          { id: "chifa-chaufa", img: "assets/img/chaufa.jpg", name: "Arroz chaufa", desc: "Arroz frito con huevo, cebolla china y sillao.", variants: [{ label: "Pollo", price: 11 }, { label: "Chancho", price: 13 }, { label: "Carne", price: 15 }] },
          { id: "chifa-aeropuerto", img: "assets/img/chaufa-aeropuerto.jpg", name: "Aeropuerto", desc: "Chaufa y tallarín juntos: el clásico de siempre.", variants: [{ label: "Pollo", price: 12 }, { label: "Chancho", price: 14 }, { label: "Carne", price: 16 }] },
          { id: "chifa-salvaje", img: "assets/img/chaufa-salvaje.jpg", name: "Chaufa salvaje", desc: "Chaufa con carnes y verdura, porción generosa.", variants: [{ label: "Pollo", price: 13 }, { label: "Chancho", price: 15 }, { label: "Carne", price: 17 }] },
          { id: "chifa-combinado", img: "assets/img/chifa-combinado.jpg", name: "Combinado", desc: "Chaufa, tallarín saltado y verduras.", variants: [{ label: "Pollo", price: 15 }, { label: "Chancho", price: 17 }, { label: "Carne", price: 19 }] },
          { id: "chifa-tallarin", img: "assets/img/tallarin.jpg", name: "Tallarín chifa", desc: "Fideos salteados con verduras y sillao.", variants: [{ label: "Pollo", price: 13 }, { label: "Chancho", price: 15 }, { label: "Carne", price: 17 }] }
        ]
      }
    ]
  },
  {
    id: "pizzas",
    label: "Pizzas",
    icon: "i-pizza",
    kicker: "Recién horneadas",
    note: "Masa fresca. Disponible mediana o familiar.",
    groups: [
      {
        title: "Día pizzero",
        promo: true,
        items: [
          { id: "pz-dia-1", img: "assets/img/pizza-dia-1.jpg", name: "1 pizza familiar + Pepsi 1.5 L", desc: "Elige tu pizza favorita y la acompañamos con gaseosa.", price: 28 },
          { id: "pz-dia-2", img: "assets/img/pizza-dia-2.jpg", name: "2 pizzas familiares + Pepsi 1.5 L", desc: "Hawaiana o americana. Ideal para compartir.", price: 41 }
        ]
      },
      {
        title: "Nuestras pizzas",
        items: [
          { id: "pz-americana", img: "assets/img/pizza-americana.jpg", name: "Americana", desc: "Queso y jamón.", variants: [{ label: "Mediana", price: 20 }, { label: "Familiar", price: 25 }] },
          { id: "pz-hawaiana", img: "assets/img/pizza-hawaiana.jpg", name: "Hawaiana", desc: "Queso, jamón y piña.", variants: [{ label: "Mediana", price: 22 }, { label: "Familiar", price: 26 }] },
          { id: "pz-pepperoni", img: "assets/img/pizza-pepperoni.jpg", name: "Pepperoni", desc: "Queso, jamón y pepperoni.", variants: [{ label: "Mediana", price: 24 }, { label: "Familiar", price: 29 }] },
          { id: "pz-primavera", img: "assets/img/pizza-primavera.jpg", name: "Primavera", desc: "Queso, tocino, maíz y jamón.", variants: [{ label: "Mediana", price: 24 }, { label: "Familiar", price: 29 }] },
          { id: "pz-tropical", img: "assets/img/pizza-tropical.jpg", name: "Tropical", desc: "Queso, jamón, piña y salsa tropical.", variants: [{ label: "Mediana", price: 22 }, { label: "Familiar", price: 28 }] },
          { id: "pz-brava", img: "assets/img/pizza-brava.jpg", name: "Brava", desc: "Queso, jamón, tocino, aceituna, pimiento y maíz.", variants: [{ label: "Mediana", price: 25 }, { label: "Familiar", price: 32 }] }
        ]
      }
    ]
  },
  {
    id: "criollos",
    label: "Platos criollos",
    icon: "i-plate",
    kicker: "Sabor peruano",
    note: "Platos de fondo, bien servidos.",
    groups: [
      {
        title: "Platos criollos",
        items: [
          { id: "crio-lomo", img: "assets/img/lomo-saltado.jpg", name: "Lomo saltado", desc: "Lomo de res al fuego alto con cebolla, tomate y papas fritas.", price: 15 },
          { id: "crio-pollo", img: "assets/img/pollo-saltado.jpg", name: "Pollo saltado", desc: "Pollo salteado con cebolla y tomate, papas fritas.", price: 13 },
          { id: "crio-tallarin", img: "assets/img/tallarin-saltado.jpg", name: "Tallarín saltado criollo", desc: "Fideos con carne, verduras y papas.", price: 15 }
        ]
      }
    ]
  },
  {
    id: "extras",
    label: "Platos extra",
    icon: "i-plus",
    kicker: "Para completar",
    groups: [
      {
        title: "Pollo",
        items: [
          { id: "ex-enrollado", img: "assets/img/pollo-enrollado.jpg", name: "Pollo enrollado", desc: "Pollo enrollado con verdura y salsa de la casa.", price: 15 },
          { id: "ex-verduras", img: "assets/img/pollo-verduras.jpg", name: "Pollo c/ verduras", desc: "Salteado con brócoli, vainitas y zanahoria.", price: 15 },
          { id: "ex-pina", img: "assets/img/pollo-pina.jpg", name: "Pollo c/ piña", desc: "En salsa de piña, dulce y ácido.", price: 15 },
          { id: "ex-durazno", img: "assets/img/pollo-durazno.jpg", name: "Pollo c/ durazno", desc: "En salsa de durazno, suave y frutal.", price: 15 },
          { id: "ex-chijaukay", img: "assets/img/pollo-chijaukay.jpg", name: "Pollo chijaukay", desc: "Pollo crocante en salsa de tamarindo.", price: 15 },
          { id: "ex-tipakay", img: "assets/img/pollo-tipakay.jpg", name: "Pollo tipakay", desc: "Pollo crocante con salsa agridulce.", price: 15 }
        ]
      },
      {
        title: "Sopas y chaufas",
        items: [
          { id: "ex-tortilla", img: "assets/img/tortilla-chaufa.jpg", name: "Tortilla c/ chaufa", desc: "Tortilla de huevo rellena de chaufa.", price: 15 },
          { id: "ex-chaufa-chinito", img: "assets/img/chaufa-chinito.jpg", name: "Chaufa Chinito", desc: "El chaufa de la casa, con todo.", price: 15 },
          { id: "ex-wantan", img: "assets/img/sopa-wantan.jpg", name: "Sopa wantan", desc: "Caldo de pollo con wantanes y verduras.", price: 10 },
          { id: "ex-kion", img: "assets/img/sopa-kion.jpg", name: "Sopa kion", desc: "Caldo aromático con kion y pollo.", price: 10 }
        ]
      }
    ]
  }
];
