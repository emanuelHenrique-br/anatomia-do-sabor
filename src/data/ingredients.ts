export interface Ingredient {
  id: string;
  name: string;
  detail: string;
  assembledY: number;
  explodedSlot: number;
  tiltX: number;
  tiltZ: number;
  scaleExploded: number;
  stiffness: number;
}

export const ingredients: readonly Ingredient[] = [
  {
    "id": "top-bun",
    "name": "Pão Brioche",
    "detail": "Glaceado na manteiga & gergelim tostado",
    "assembledY": -56.0,
    "explodedSlot": -4.0,
    "tiltX": -6.0,
    "tiltZ": -1.8,
    "scaleExploded": 1.02,
    "stiffness": 260
  },
  {
    "id": "sauce",
    "name": "Molho Artesanal",
    "detail": "Emulsão defumada com páprica e ervas",
    "assembledY": -34.0,
    "explodedSlot": -3.0,
    "tiltX": -4.0,
    "tiltZ": 1.4,
    "scaleExploded": 1.01,
    "stiffness": 310
  },
  {
    "id": "lettuce",
    "name": "Alface Crespa",
    "detail": "Folhas frescas colhidas na hora",
    "assembledY": -24.0,
    "explodedSlot": -2.0,
    "tiltX": -2.5,
    "tiltZ": -1.2,
    "scaleExploded": 1.04,
    "stiffness": 340
  },
  {
    "id": "tomato",
    "name": "Tomate Caqui",
    "detail": "Fatias finas com flor de sal",
    "assembledY": -13.0,
    "explodedSlot": -1.0,
    "tiltX": -1.5,
    "tiltZ": 1.6,
    "scaleExploded": 1.02,
    "stiffness": 300
  },
  {
    "id": "onion-pickles",
    "name": "Cebola Roxa & Picles",
    "detail": "Anéis crus e conserva crocante",
    "assembledY": -5.0,
    "explodedSlot": 0.0,
    "tiltX": 0.0,
    "tiltZ": -1.5,
    "scaleExploded": 1.03,
    "stiffness": 280
  },
  {
    "id": "cheddar",
    "name": "Cheddar Envelhecido",
    "detail": "Fatia dupla em ponto de fusão",
    "assembledY": 5.0,
    "explodedSlot": 1.0,
    "tiltX": 1.5,
    "tiltZ": 1.2,
    "scaleExploded": 1.03,
    "stiffness": 230
  },
  {
    "id": "patty",
    "name": "Blend Artesanal",
    "detail": "180g selado na brasa alta",
    "assembledY": 16.0,
    "explodedSlot": 2.0,
    "tiltX": 2.5,
    "tiltZ": -1.0,
    "scaleExploded": 1.04,
    "stiffness": 145
  },
  {
    "id": "bacon",
    "name": "Bacon Defumado",
    "detail": "Tiras caramelizadas e crocantes",
    "assembledY": 31.0,
    "explodedSlot": 3.0,
    "tiltX": 4.0,
    "tiltZ": 1.8,
    "scaleExploded": 1.02,
    "stiffness": 210
  },
  {
    "id": "bottom-bun",
    "name": "Base Brioche",
    "detail": "Tostada na manteiga clarificada",
    "assembledY": 46.0,
    "explodedSlot": 4.0,
    "tiltX": 6.0,
    "tiltZ": -0.8,
    "scaleExploded": 1.0,
    "stiffness": 165
  }
];
