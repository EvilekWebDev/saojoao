'use client';

import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CountdownProps {
  /** Data alvo no formato "YYYY-MM-DDTHH:mm:ss" (local do usuário) */
  targetISO: string;
  /** Cor do texto — "light" pra usar sobre fundo escuro, "dark" pra claro */
  variant?: 'light' | 'dark';
  /** Mostrar ícone de relógio */
  showIcon?: boolean;
  className?: string;
}

interface Parts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  finished: boolean;
}

function getRemaining(target: Date): Parts {
  const diff = target.getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, finished: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, finished: false };
}

const pad = (n: number) => String(n).padStart(2, '0');

export function Countdown({
  targetISO,
  variant = 'light',
  showIcon = true,
  className,
}: CountdownProps) {
  const target = useMemo(() => new Date(targetISO), [targetISO]);
  const [parts, setParts] = useState<Parts>(() => getRemaining(target));

  useEffect(() => {
    // Atualiza a cada 1s, mas só no client
    const id = setInterval(() => {
      setParts(getRemaining(target));
    }, 1000);
    return () => clearInterval(id);
  }, [target]);

  const isLight = variant === 'light';
  const cardBg = isLight
    ? 'bg-creme-50/95 text-terra-900'
    : 'bg-terra-900/85 text-creme-50 backdrop-blur-sm';
  const cardBorder = isLight ? 'border-fogueira-500' : 'border-mostarda-500';
  const labelColor = isLight ? 'text-terra-700' : 'text-creme-100';

  if (parts.finished) {
    return (
      <div className={cn('flex items-center justify-center gap-2', className)}>
        <div
          className={cn(
            'rounded-xl border-2 px-6 py-3 font-bold',
            cardBg,
            cardBorder
          )}
        >
          🎆 O prazo chegou!
        </div>
      </div>
    );
  }

  const units: { value: number; label: string }[] = [
    { value: parts.days, label: 'Dias' },
    { value: parts.hours, label: 'Horas' },
    { value: parts.minutes, label: 'Min' },
    { value: parts.seconds, label: 'Seg' },
  ];

  return (
    <div className={cn('flex flex-col items-center gap-3', className)}>
      {showIcon && (
        <div
          className={cn(
            'flex items-center gap-2 text-sm font-semibold uppercase tracking-widest',
            isLight ? 'text-terra-800' : 'text-mostarda-400'
          )}
        >
          <Clock className="h-4 w-4" />
          <span>Oferta encerra em</span>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        {units.map((u, i) => (
          <motion.div
            key={u.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
            className="flex items-center"
          >
            <div
              className={cn(
                'flex min-w-[64px] flex-col items-center rounded-xl border-2 px-3 py-2 shadow-md sm:min-w-[80px] sm:px-4 sm:py-3',
                cardBg,
                cardBorder
              )}
            >
              <motion.span
                key={u.value} // re-renderiza a cada segundo pra animar
                initial={{ scale: 1.15, opacity: 0.7 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.25 }}
                className="font-manuscrita text-3xl font-bold leading-none sm:text-5xl"
              >
                {pad(u.value)}
              </motion.span>
              <span
                className={cn(
                  'mt-1 text-[10px] font-semibold uppercase tracking-wider sm:text-xs',
                  labelColor
                )}
              >
                {u.label}
              </span>
            </div>
            {i < units.length - 1 && (
              <span
                className={cn(
                  'mx-1 font-manuscrita text-2xl sm:mx-2 sm:text-3xl',
                  isLight ? 'text-fogueira-500' : 'text-mostarda-400'
                )}
                aria-hidden
              >
                :
              </span>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
