import { motion, useTransform, type MotionValue } from 'framer-motion';
import type { Ingredient } from '../data/ingredients';

interface IngredientCalloutProps {
  ingredient: Ingredient;
  position: number;
  progress: MotionValue<number>;
  dimmed: boolean;
  highlighted: boolean;
}

export function IngredientCallout({ ingredient, position, progress, dimmed, highlighted }: IngredientCalloutProps) {
  const start = 0.35 + position * 0.035;
  const reveal = useTransform(progress, [0, start, start + 0.1, 1], [0, 0, 1, 1]);
  const opacity = useTransform(() => reveal.get() * (dimmed ? 0.25 : 1));
  const side = position % 2 === 0 ? 'right' : 'left';

  return (
    <motion.div className={`ingredient-callout ingredient-callout--${side}${highlighted ? ' ingredient-callout--highlighted' : ''}`} style={{ opacity }} aria-hidden="true">
      <span className="ingredient-leader" />
      <div className="ingredient-label">
        <span className="ingredient-index">{String(position + 1).padStart(2, '0')}</span>
        <strong>{ingredient.name}</strong>
        <p>{ingredient.detail}</p>
      </div>
    </motion.div>
  );
}
