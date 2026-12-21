import { useCallback, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ingredients } from '../data/ingredients';
import { BurgerLayer } from './BurgerLayer';
import { usePointerTilt } from '../hooks/usePointerTilt';
import { IngredientDetail } from './IngredientDetail';

export function BurgerStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = !!useReducedMotion();
  const tilt = usePointerTilt(reduced);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.0001,
  });
  // Direct scrubbing remains available; reduced motion removes inertia and depth.
  const progress = reduced ? scrollYProgress : smoothProgress;
  const upOpacity = useTransform(progress, [0, 0.15, 1], [0.25, 0.6, 1]);
  const downOpacity = useTransform(progress, [0, 0.85, 1], [1, 0.6, 0.25]);
  const shadowScale = useTransform(progress, [0, 1], [1, 0.65]);
  const shadowOpacity = useTransform(progress, [0, 1], [0.5, 0.18]);
  const framingScale = useTransform(progress, [0, 1], [1.1, 1]);
  const titleOpacity = useTransform(progress, [0, 0.05, 0.3, 1], [1, 1, 0, 0]);
  const lightOpacity = useTransform(progress, [0, 1], [0.24, 0.6]);
  const lightScaleY = useTransform(progress, [0, 1], [0.6, 1.15]);
  const shadowY = useTransform(progress, [0, 1], ['0svh', '24svh']);
  const captionOpacity = useTransform(progress, [0, 0.3, 0.38, 1], [0, 0, 1, 1]);
  const beamOpacity = useTransform(progress, [0, 1], [0.1, 0.23]);
  const beamX = useTransform(progress, [0, 1], ['-4vw', '4vw']);
  const hintOpacity = useTransform(progress, [0, 0.55, 0.7, 1], [0, 0, 1, 1]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [interactive, setInteractive] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  useMotionValueEvent(progress, 'change', (value) => {
    setActiveIndex(Math.min(ingredients.length - 1, Math.max(0, Math.floor((value - 0.35) / 0.07))));
    setInteractive(value >= 0.55);
    if (value < 0.5) {
      setSelectedId(null);
      setHoveredId(null);
    }
  });
  const activeIngredient = ingredients[activeIndex]!;
  const exploredId = interactive ? selectedId ?? hoveredId : null;
  const exploredIndex = ingredients.findIndex((ingredient) => ingredient.id === exploredId);
  const exploredIngredient = ingredients[exploredIndex];
  const onHover = useCallback((id: string | null) => setHoveredId(id), []);
  const onSelect = useCallback((id: string) => {
    setSelectedId((current) => current === id ? null : id);
    setHoveredId(null);
  }, []);
  const closeDetail = useCallback(() => {
    if (selectedId) document.querySelector<HTMLButtonElement>(`[data-ingredient="${selectedId}"]`)?.focus({ preventScroll: true });
    setSelectedId(null);
    setHoveredId(null);
  }, [selectedId]);

  return (
    <section ref={sectionRef} className="story" aria-label="Role para baixo para desmontar o lanche e para cima para montar" onKeyDown={(event) => { if (event.key === 'Escape' && exploredId) { event.preventDefault(); closeDetail(); } }}>
      <div className="story-stage">
        <div className="studio-glow" aria-hidden="true" />
        <motion.div className="studio-beam" aria-hidden="true" style={{ opacity: beamOpacity, x: reduced ? 0 : beamX }} />
        <motion.div className="ingredient-light" aria-hidden="true" style={{ opacity: lightOpacity, scaleY: reduced ? 1 : lightScaleY }} />
        <div className="glass-frame" aria-hidden="true" />
        <motion.h1 className="flavor-title" style={{ opacity: titleOpacity }}>
          <span>uma construção</span>{' '}<span>de sabores</span>
        </motion.h1>
        <div className="burger-scene" onPointerMove={tilt.onPointerMove} onPointerLeave={tilt.onPointerLeave} role="group" aria-label="Explore as nove camadas do hambúrguer artesanal">
          <MotionConfig reducedMotion="never">
            <motion.div className="burger-rig" style={{ scale: reduced ? 1 : framingScale, rotateX: reduced ? 0 : tilt.rotateX, rotateY: reduced ? 0 : tilt.rotateY }}>
              {ingredients.map((ingredient, position) => (
                <BurgerLayer key={ingredient.id} ingredient={ingredient} position={position} progress={progress} reduced={reduced} interactive={interactive} selected={selectedId === ingredient.id} highlighted={exploredId === ingredient.id} dimmed={!!exploredId && exploredId !== ingredient.id} onHover={onHover} onSelect={onSelect} />
              ))}
            </motion.div>
            <motion.div className="contact-shadow" aria-hidden="true" style={{ y: reduced ? 0 : shadowY, scale: reduced ? 1 : shadowScale, opacity: shadowOpacity }} />
          </MotionConfig>
        </div>
        <motion.div className={`mobile-ingredient${exploredId ? ' mobile-ingredient--hidden' : ''}`} aria-hidden="true" style={{ opacity: captionOpacity }}>
          <span className="mobile-ingredient-index">{String(activeIndex + 1).padStart(2, '0')}<span> / 09</span></span>
          <div><strong>{activeIngredient.name}</strong><p>{activeIngredient.detail}</p></div>
        </motion.div>
        {!exploredId && <motion.p className="explore-hint" style={{ opacity: hintOpacity }}>Toque ou clique em um ingrediente</motion.p>}
        <AnimatePresence initial={false}>
          {exploredIngredient && <IngredientDetail key="ingredient-detail" ingredient={exploredIngredient} index={exploredIndex} pinned={!!selectedId} onClose={closeDetail} />}
        </AnimatePresence>
        <div className="scroll-cue" role="img" aria-label="Role para baixo para desmontar; role para cima para montar">
          <motion.svg style={{ opacity: upOpacity }} width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="m6 15 6-6 6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </motion.svg>
          <span className="cue-divider" aria-hidden="true" />
          <motion.svg style={{ opacity: downOpacity }} width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </motion.svg>
        </div>
      </div>
    </section>
  );
}
