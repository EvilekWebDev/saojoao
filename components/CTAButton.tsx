'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Flame } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CTAButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  size?: 'md' | 'lg' | 'xl';
  /** Texto pequeno acima do botão (ex: "Toque no botão abaixo 👇") */
  hint?: string;
  className?: string;
  withFireIcon?: boolean;
  /** id único pra rastreamento opcional via analytics */
  ctaId?: string;
}

/**
 * Botão CTA padrão da página. Lê a URL de checkout da env var.
 * NUNCA aceitar URL hardcoded — sempre via `href` que vem da env var.
 */
export function CTAButton({
  href,
  children,
  variant = 'primary',
  size = 'lg',
  hint,
  className,
  withFireIcon = true,
  ctaId,
}: CTAButtonProps) {
  if (!href) {
    // Fail-safe: se a env var não estiver configurada, renderiza um aviso visível
    // ao invés de um link quebrado.
    if (process.env.NODE_ENV !== 'production') {
      console.warn(
        '[CTAButton] href ausente — verifique a env var NEXT_PUBLIC_CACKTO_URL'
      );
    }
    return (
      <button
        type="button"
        disabled
        className={cn(
          'cursor-not-allowed rounded-2xl bg-terra-700/60 px-6 py-4 text-creme-50/80',
          className
        )}
      >
        URL de checkout não configurada
      </button>
    );
  }

  const sizeMap = {
    md: 'px-6 py-3 text-base sm:text-lg',
    lg: 'px-8 py-4 text-lg sm:text-2xl',
    xl: 'px-10 py-5 text-xl sm:text-3xl',
  } as const;

  const wrapperSize = {
    md: 'text-base',
    lg: 'text-lg sm:text-xl',
    xl: 'text-xl sm:text-2xl',
  } as const;

  return (
    <div className={cn('flex flex-col items-center gap-2', wrapperSize[size], className)}>
      {hint && (
        <span className="animate-pulse-slow font-semibold text-creme-50 drop-shadow">
          {hint}
        </span>
      )}

      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        data-cta={ctaId ?? 'main'}
        whileHover={{ scale: 1.04, y: -2 }}
        whileTap={{ scale: 0.97, y: 1 }}
        transition={{ type: 'spring', stiffness: 320, damping: 18 }}
        className={cn(
          'btn-cta inline-flex w-full max-w-xl items-center justify-center gap-3 rounded-2xl text-center sm:w-auto',
          sizeMap[size],
          variant === 'secondary' && '!bg-terra-800 !border-creme-50/40'
        )}
        onClick={() => {
          // Hook opcional pra disparar evento de analytics
          // (FB Pixel e GA escutam o evento global "InitiateCheckout" se quiser plugar depois)
          if (typeof window !== 'undefined') {
            window.dispatchEvent(
              new CustomEvent('cta_click', {
                detail: { ctaId: ctaId ?? 'main', href },
              })
            );
          }
        }}
      >
        {withFireIcon && (
          <Flame className="h-5 w-5 shrink-0 animate-flame sm:h-7 sm:w-7" />
        )}
        <span className="font-extrabold tracking-wide">{children}</span>
        <ArrowRight className="h-5 w-5 shrink-0 sm:h-7 sm:w-7" />
      </motion.a>
    </div>
  );
}
