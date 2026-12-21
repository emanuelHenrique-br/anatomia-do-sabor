import { motion, useSpring, useTransform, type MotionValue } from 'framer-motion';
import type { Ingredient } from '../data/ingredients';
import { IngredientCallout } from './IngredientCallout';

interface BurgerLayerProps {
  ingredient: Ingredient;
  position: number;
  progress: MotionValue<number>;
  reduced: boolean;
  interactive: boolean;
  selected: boolean;
  highlighted: boolean;
  dimmed: boolean;
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
}

export function BurgerLayer({ ingredient, position, progress, reduced, interactive, selected, highlighted, dimmed, onHover, onSelect }: BurgerLayerProps) {
  const assembledY = `${ingredient.assembledY / 4.2}cqw`;
  const weightedProgress = useSpring(progress, { stiffness: ingredient.stiffness, damping: 30, restDelta: 0.0001 });
  const layerProgress = reduced ? progress : weightedProgress;
  const y = useTransform(layerProgress, [0, 1], [assembledY, `${ingredient.explodedSlot * 17}cqw`]);
  const rotateX = useTransform(layerProgress, [0, 1], [0, ingredient.tiltX]);
  const rotateZ = useTransform(layerProgress, [0, 1], [0, ingredient.tiltZ]);
  const scale = useTransform(layerProgress, [0, 1], [1.08, ingredient.scaleExploded * 1.08]);

  return (
    <motion.div className={`burger-layer${highlighted ? ' burger-layer--highlighted' : ''}`} data-layer={ingredient.id} style={{ zIndex: highlighted ? 20 : 9 - position, y, rotateX: reduced ? 0 : rotateX, rotateZ: reduced ? 0 : rotateZ, scale: reduced ? 1.08 : scale }}>
      <motion.div className="ingredient-visual" animate={{ opacity: dimmed ? 0.32 : 1, scale: highlighted && !reduced ? 1.035 : 1 }} transition={{ duration: reduced ? 0 : 0.18, ease: 'easeOut' }}>
        <img src={`${import.meta.env.BASE_URL}ingredients/photo/${ingredient.id}.webp`} srcSet={`${import.meta.env.BASE_URL}ingredients/photo/${ingredient.id}-960.webp 960w, ${import.meta.env.BASE_URL}ingredients/photo/${ingredient.id}.webp 1914w`} sizes="(max-width: 759px) min(94vw, 46svh, 640px), min(94vw, 51svh, 640px)" alt="" width="1914" height="822" draggable="false" fetchPriority={position === 0 ? 'high' : 'auto'} style={{ transform: `scaleY(${ingredient.photoScaleY})` }} />
      </motion.div>
      <button type="button" className="ingredient-hit" data-ingredient={ingredient.id} aria-label={`Explorar ${ingredient.name}`} aria-pressed={selected} aria-describedby={highlighted ? 'ingredient-detail-copy' : undefined} aria-hidden={!interactive} disabled={!interactive} tabIndex={interactive ? 0 : -1} onPointerEnter={(event) => { if (event.pointerType === 'mouse') onHover(ingredient.id); }} onPointerLeave={() => onHover(null)} onFocus={() => onHover(ingredient.id)} onBlur={() => onHover(null)} onClick={() => onSelect(ingredient.id)} />
      <IngredientCallout ingredient={ingredient} position={position} progress={progress} dimmed={dimmed} highlighted={highlighted} />
    </motion.div>
  );
}
