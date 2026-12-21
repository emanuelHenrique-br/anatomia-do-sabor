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
  photoScaleY: number;
}

export const ingredients: readonly Ingredient[] = [
  {
    "id": "top-bun",
    "name": "Pão Brioche",
    "detail": "Glaceado na manteiga & gergelim tostado",
    "assembledY": -86,
    "explodedSlot": -4.0,
    "tiltX": -6.0,
    "tiltZ": -1.8,
    "scaleExploded": 1.02,
    "stiffness": 260,
    "photoScaleY": 0.9
  },
  {
    "id": "sauce",
    "name": "Molho Artesanal",
    "detail": "Emulsão defumada com páprica e ervas",
    "assembledY": -39,
    "explodedSlot": -3.0,
    "tiltX": -4.0,
    "tiltZ": 1.4,
    "scaleExploded": 1.01,
    "stiffness": 310,
    "photoScaleY": 0.52
  },
  {
    "id": "lettuce",
    "name": "Alface Crespa",
    "detail": "Folhas frescas colhidas na hora",
    "assembledY": -14,
    "explodedSlot": -2.0,
    "tiltX": -2.5,
    "tiltZ": -1.2,
    "scaleExploded": 1.04,
    "stiffness": 340,
    "photoScaleY": 0.6
  },
  {
    "id": "tomato",
    "name": "Tomate Caqui",
    "detail": "Fatias finas com flor de sal",
    "assembledY": 3,
    "explodedSlot": -1.0,
    "tiltX": -1.5,
    "tiltZ": 1.6,
    "scaleExploded": 1.02,
    "stiffness": 300,
    "photoScaleY": 0.56
  },
  {
    "id": "onion-pickles",
    "name": "Cebola Roxa & Picles",
    "detail": "Anéis crus e conserva crocante",
    "assembledY": 13,
    "explodedSlot": 0.0,
    "tiltX": 0.0,
    "tiltZ": -1.5,
    "scaleExploded": 1.03,
    "stiffness": 280,
    "photoScaleY": 0.58
  },
  {
    "id": "cheddar",
    "name": "Cheddar Envelhecido",
    "detail": "Fatia dupla em ponto de fusão",
    "assembledY": 23,
    "explodedSlot": 1.0,
    "tiltX": 1.5,
    "tiltZ": 1.2,
    "scaleExploded": 1.03,
    "stiffness": 230,
    "photoScaleY": 0.58
  },
  {
    "id": "patty",
    "name": "Blend Artesanal",
    "detail": "180g selado na brasa alta",
    "assembledY": 43,
    "explodedSlot": 2.0,
    "tiltX": 2.5,
    "tiltZ": -1.0,
    "scaleExploded": 1.04,
    "stiffness": 145,
    "photoScaleY": 0.66
  },
  {
    "id": "bacon",
    "name": "Bacon Defumado",
    "detail": "Tiras caramelizadas e crocantes",
    "assembledY": 78,
    "explodedSlot": 3.0,
    "tiltX": 4.0,
    "tiltZ": 1.8,
    "scaleExploded": 1.02,
    "stiffness": 210,
    "photoScaleY": 0.55
  },
  {
    "id": "bottom-bun",
    "name": "Base Brioche",
    "detail": "Tostada na manteiga clarificada",
    "assembledY": 94,
    "explodedSlot": 4.0,
    "tiltX": 6.0,
    "tiltZ": -0.8,
    "scaleExploded": 1.0,
    "stiffness": 165,
    "photoScaleY": 0.68
  }
];
