import { motion } from 'framer-motion';
import type { Ingredient } from '../data/ingredients';

interface IngredientDetailProps {
  ingredient: Ingredient;
  index: number;
  pinned: boolean;
  onClose: () => void;
}

export function IngredientDetail({ ingredient, index, pinned, onClose }: IngredientDetailProps) {
  return (
    <motion.aside className={`ingredient-detail${index >= 5 ? ' ingredient-detail--upper' : ''}`} role="region" aria-label={`Detalhes de ${ingredient.name}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.16 }}>
      <div className="detail-topline">
        <span className="detail-kicker">CAMADA {String(index + 1).padStart(2, '0')} / 09</span>
        {pinned && <button type="button" className="detail-close" aria-label="Fechar detalhes do ingrediente" onClick={onClose}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg></button>}
      </div>
      <h2>{ingredient.name}</h2>
      <span className="detail-texture">{ingredient.texture}</span>
      <p id="ingredient-detail-copy">{ingredient.story}</p>
      <span className="detail-hint">{pinned ? 'Esc para voltar à composição' : 'Clique para manter este detalhe aberto'}</span>
    </motion.aside>
  );
}
