'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Flame, Sparkles } from 'lucide-react';
import { Countdown } from './Countdown';
import { CTAButton } from './CTAButton';
import { Bandeirinhas } from './Bandeirinhas';

interface HeroProps {
  checkoutUrl: string;
  /** ISO da data final da oferta (24/06/2026 às 23:59) */
  targetDateISO: string;
}

export function Hero({ checkoutUrl, targetDateISO }: HeroProps) {
  const ref = useRef<HTMLElement>(null);

  // Parallax: vídeo sobe um pouco enquanto o conteúdo desce
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const videoY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative isolate flex min-h-[100svh] w-full flex-col overflow-hidden"
    >
      {/* Vídeo de fundo com parallax */}
      <motion.div
        className="absolute inset-0 -z-10"
        style={{ y: videoY, scale: videoScale }}
        aria-hidden
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/images/hero-fallback.jpg"
          className="h-full w-full object-cover"
          preload="metadata"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>

        {/* Overlay escuro semi-transparente pra contraste do texto */}
        <div className="absolute inset-0 bg-black/40" aria-hidden />

        {/* Gradiente extra embaixo pra suavizar a transição pra próxima seção */}
        <div
          className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-black/70"
          aria-hidden
        />
      </motion.div>

      {/* Conteúdo do hero */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-4 py-20 text-center sm:px-6"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-4 inline-flex items-center gap-2 rounded-full border-2 border-mostarda-400 bg-terra-800/70 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-mostarda-400 backdrop-blur sm:text-sm"
        >
          <Flame className="h-4 w-4 animate-flame" />
          <span>Edição limitada — Festa Junina 2026</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="headline font-manuscrita text-creme-50"
        >
          São João é dia 24 —{' '}
          <span className="block text-mostarda-400 drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)] sm:inline">
            Garanta AGORA
          </span>{' '}
          as 25 Receitas que Mais Vendem em Barraca de Festa Junina
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="subheadline mt-5 max-w-3xl text-creme-50/95"
        >
          Receitas testadas, com baixo custo e alto giro. Pra você lucrar de
          verdade nessa época, não só fazer doce bonito.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-8 w-full"
        >
          <Countdown targetISO={targetDateISO} variant="light" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-8 w-full"
        >
          <CTAButton
            href={checkoutUrl}
            size="xl"
            hint="⚡ Toque no botão abaixo e comece a lucrar hoje"
            ctaId="hero"
          >
            QUERO MINHAS 25 RECEITAS AGORA
          </CTAButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-creme-50/90 sm:text-sm"
        >
          <span className="flex items-center gap-1.5">
            <Sparkles className="h-4 w-4 text-mostarda-400" />
            Acesso imediato
          </span>
          <span className="flex items-center gap-1.5">
            <Sparkles className="h-4 w-4 text-mostarda-400" />
            Pagamento seguro
          </span>
          <span className="flex items-center gap-1.5">
            <Sparkles className="h-4 w-4 text-mostarda-400" />
            Funciona no celular
          </span>
        </motion.div>
      </motion.div>

      {/* Bandeirinhas na base do hero */}
      <div className="relative z-10 -mb-px">
        <Bandeirinhas colors={['vermelho', 'amarelo', 'azul', 'branco']} height={64} />
      </div>
    </section>
  );
}
