'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface BandeirinhasProps {
  /** Quais cores usar (na ordem) */
  colors?: ('vermelho' | 'amarelo' | 'azul' | 'branco')[];
  className?: string;
  /** Espessura em pixels */
  height?: number;
}

/**
 * Faixa decorativa de bandeirinhas triangulares.
 * Usa SVG puro (zero dependências) com leve animação de sway.
 */
export function Bandeirinhas({
  colors = ['vermelho', 'amarelo', 'azul', 'branco'],
  className,
  height = 56,
}: BandeirinhasProps) {
  const colorMap: Record<string, string> = {
    vermelho: '#9D0208',
    amarelo: '#FAA307',
    azul: '#1E6091',
    branco: '#FFF8E7',
  };

  // Triângulo equilátero com base 60
  const W = 60;
  const path = `M0,0 L${W / 2},${height} L${W},0 Z`;

  const pattern = colors
    .map((c) => `<path d="${path}" fill="${colorMap[c]}" />`)
    .join('');

  return (
    <motion.div
      aria-hidden
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={cn('relative w-full overflow-hidden', className)}
      style={{ height }}
    >
      <svg
        viewBox={`0 0 ${W} ${height}`}
        preserveAspectRatio="none"
        className="h-full w-full animate-sway"
        style={{ transformOrigin: 'top center' }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={`bandeirinhas-${colors.join('-')}`}
            x="0"
            y="0"
            width={W}
            height={height}
            patternUnits="userSpaceOnUse"
          >
            <g dangerouslySetInnerHTML={{ __html: pattern }} />
          </pattern>
        </defs>
        <rect
          x="0"
          y="0"
          width="100%"
          height="100%"
          fill={`url(#bandeirinhas-${colors.join('-')})`}
        />
      </svg>
    </motion.div>
  );
}
