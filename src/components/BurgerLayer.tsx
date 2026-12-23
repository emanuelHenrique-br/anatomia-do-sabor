import { motion, useTransform, type MotionValue } from 'framer-motion';
import type { Ingredient } from '../data/ingredients';
import { IngredientCallout } from './IngredientCallout';

interface BurgerLayerProps {
  ingredient: Ingredient;
  position: number;
  progress: MotionValue<number>;
  reduced: boolean;
}

export function BurgerLayer({ ingredient, position, progress, reduced }: BurgerLayerProps) {
  const assembledY = `${ingredient.assembledY / 4.2}cqw`;
  // Todas as camadas compartilham a mesma fase. Molas independentes permitem
  // que ingredientes vizinhos se ultrapassem durante inversões da rolagem.
  const layerProgress = progress;
  const y = useTransform(layerProgress, [0, 1], [assembledY, `${ingredient.explodedSlot * 17}cqw`]);
  const rotateX = useTransform(layerProgress, [0, 1], [0, ingredient.tiltX]);
  const rotateZ = useTransform(layerProgress, [0, 1], [0, ingredient.tiltZ]);
  const scale = useTransform(layerProgress, [0, 1], [1.08, ingredient.scaleExploded * 1.08]);

  return (
    <motion.div className="burger-layer" data-layer={ingredient.id} style={{ zIndex: 9 - position, y, rotateX: reduced ? 0 : rotateX, rotateZ: reduced ? 0 : rotateZ, scale: reduced ? 1.08 : scale }}>
      <div className="ingredient-visual">
        <img src={`${import.meta.env.BASE_URL}ingredients/photo/${ingredient.id}.webp`} srcSet={`${import.meta.env.BASE_URL}ingredients/photo/${ingredient.id}-960.webp 960w, ${import.meta.env.BASE_URL}ingredients/photo/${ingredient.id}.webp 1914w`} sizes="(max-width: 759px) min(94vw, 46svh, 640px), min(94vw, 51svh, 640px)" alt="" width="1914" height="822" draggable="false" fetchPriority={position === 0 ? 'high' : 'auto'} style={{ transform: `scaleY(${ingredient.photoScaleY})` }} />
      </div>
      <IngredientCallout ingredient={ingredient} position={position} progress={progress} />
    </motion.div>
  );
}
