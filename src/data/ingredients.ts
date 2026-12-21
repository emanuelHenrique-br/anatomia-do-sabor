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
  story: string;
  texture: string;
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
    "story": "Miolo macio, casca dourada e um brilho de manteiga. O brioche abre a composição com uma doçura leve e segura todas as texturas do recheio.",
    "texture": "Macio e amanteigado",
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
    "story": "A emulsão cremosa envolve as camadas sem encobrir os sabores. Páprica defumada e ervas conectam o frescor dos vegetais ao tostado da brasa.",
    "texture": "Cremoso e defumado",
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
    "story": "As bordas crespas e as nervuras preservam a personalidade da folha. Um contraponto fresco e crocante para as camadas quentes.",
    "texture": "Fresco e crocante",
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
    "story": "Fatias finas revelam a polpa e as sementes. A suculência e a acidez leve equilibram a intensidade da carne e do queijo.",
    "texture": "Suculento e delicado",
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
    "story": "Anéis translúcidos e picles em conserva acrescentam contraste. Uma camada fina que traz acidez, textura e um final mais vivo.",
    "texture": "Crocante e levemente ácido",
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
    "story": "O cheddar acompanha as curvas do recheio. O calor amacia as bordas e cria uma camada cremosa de sabor intenso.",
    "texture": "Fundente e encorpado",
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
    "story": "A crosta marcada pela brasa contrasta com o interior suculento. O blend de 180 g é o centro de gravidade da composição.",
    "texture": "Selado e suculento",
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
    "story": "Tiras com bordas caramelizadas e pequenas ondulações. A defumação e a crocância aparecem como um detalhe intenso entre as camadas.",
    "texture": "Crocante e caramelizado",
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
    "story": "A face tostada na manteiga fecha a composição. Uma base macia, dourada e resistente o suficiente para receber os sucos do recheio.",
    "texture": "Tostado e macio",
    "photoScaleY": 0.68
  }
];
