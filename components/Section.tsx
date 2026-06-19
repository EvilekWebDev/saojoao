'use client';

import { motion, type Variants } from 'framer-motion';
import { cn } from '@/lib/utils';

interface SectionProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
  /** Quando true, sem padding lateral (ex: vídeo full-bleed) */
  flush?: boolean;
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

/**
 * Wrapper de seção com reveal fade-in-up via Framer Motion (whileInView).
 * - Respeita prefers-reduced-motion.
 * - Ativa once pra não re-animar a cada scroll.
 */
export function Section({ id, className, children, flush }: SectionProps) {
  return (
    <motion.section
      id={id}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className={cn('relative w-full', flush ? '' : 'px-4 py-16 sm:px-6 sm:py-24', className)}
    >
      {children}
    </motion.section>
  );
}
