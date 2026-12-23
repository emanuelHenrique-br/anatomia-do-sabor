export interface Ingredient {
  id: string;
  name: string;
  detail: string;
  assembledY: number;
  explodedY: number;
  photoScaleY: number;
  visibleTop: number;
  visibleBottom: number;
}

export const ingredients: readonly Ingredient[] = [
  {
    "id": "top-bun",
    "name": "Pão Brioche",
    "detail": "Glaceado na manteiga & gergelim tostado",
    "assembledY": -168.216481,
    "photoScaleY": 0.75,
    "visibleTop": -0.14741918665276327,
    "visibleBottom": 0.14233576642335766,
    "explodedY": -295.896481
  },
  {
    "id": "sauce",
    "name": "Molho Artesanal",
    "detail": "Emulsão defumada com páprica e ervas",
    "assembledY": -97.120423,
    "photoScaleY": 0.22,
    "visibleTop": -0.022940563086548484,
    "visibleBottom": 0.02856100104275287,
    "explodedY": -192.880423
  },
  {
    "id": "lettuce",
    "name": "Alface Crespa",
    "detail": "Folhas frescas colhidas na hora",
    "assembledY": -59.302466,
    "photoScaleY": 0.45,
    "visibleTop": -0.057481751824817524,
    "visibleBottom": 0.06803962460896767,
    "explodedY": -123.142466
  },
  {
    "id": "tomato",
    "name": "Tomate Caqui",
    "detail": "Fatias finas com flor de sal",
    "assembledY": -12.018087,
    "photoScaleY": 0.36,
    "visibleTop": -0.0405422314911366,
    "visibleBottom": 0.05086548488008342,
    "explodedY": -43.938087
  },
  {
    "id": "onion-pickles",
    "name": "Cebola Roxa & Picles",
    "detail": "Anéis crus e conserva crocante",
    "assembledY": 22.981621,
    "photoScaleY": 0.3,
    "visibleTop": -0.02846715328467153,
    "visibleBottom": 0.035818561001042755,
    "explodedY": 22.981621
  },
  {
    "id": "cheddar",
    "name": "Cheddar Envelhecido",
    "detail": "Fatia dupla em ponto de fusão",
    "assembledY": 51.676184,
    "photoScaleY": 0.24,
    "visibleTop": -0.028501827040194883,
    "visibleBottom": 0.032009744214372714,
    "explodedY": 83.596184
  },
  {
    "id": "patty",
    "name": "Blend Artesanal",
    "detail": "180g selado na brasa alta",
    "assembledY": 103.921445,
    "photoScaleY": 0.52,
    "visibleTop": -0.0883837330552659,
    "visibleBottom": 0.09380604796663192,
    "explodedY": 167.761445
  },
  {
    "id": "bacon",
    "name": "Bacon Defumado",
    "detail": "Tiras caramelizadas e crocantes",
    "assembledY": 154.985386,
    "photoScaleY": 0.3,
    "visibleTop": -0.023774765380604797,
    "visibleBottom": 0.03988529718456726,
    "explodedY": 250.745386
  },
  {
    "id": "bottom-bun",
    "name": "Base Brioche",
    "detail": "Tostada na manteiga clarificada",
    "assembledY": 192.577795,
    "photoScaleY": 0.5,
    "visibleTop": -0.04562043795620438,
    "visibleBottom": 0.08941605839416057,
    "explodedY": 320.257795
  }
];
