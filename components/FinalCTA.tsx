'use client';

import { motion } from 'framer-motion';
import { Flame, Sparkles } from 'lucide-react';
import { Section } from './Section';
import { Countdown } from './Countdown';
import { CTAButton } from './CTAButton';
import { Bandeirinhas } from './Bandeirinhas';

interface FinalCTAProps {
  checkoutUrl: string;
  targetDateISO: string;
}

export function FinalCTA({ checkoutUrl, targetDateISO }: FinalCTAProps) {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-terra-900 via-terra-800 to-terra-900">
      {/* Glow de fogueira no fundo */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(232,93,4,0.35),transparent_60%)]"
      />

      <Section flush={false} className="relative max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, type: 'spring' }}
          className="mb-6 inline-flex items-center justify-center gap-2 rounded-full border-2 border-mostarda-500 bg-terra-800/80 px-5 py-2 text-sm font-extrabold uppercase tracking-widest text-mostarda-400 backdrop-blur"
        >
          <Flame className="h-5 w-5 animate-flame" />
          <span>Última chamada</span>
          <Flame className="h-5 w-5 animate-flame" />
        </motion.div>

        <h2 className="headline font-manuscrita text-creme-50">
          São João é dia{' '}
          <span className="text-mostarda-400 drop-shadow-[0_0_20px_rgba(250,163,7,0.5)]">
            24 de junho
          </span>
          . Vai deixar passar?
        </h2>

        <p className="subheadline mx-auto mt-4 max-w-2xl text-creme-100/90">
          Cada hora que você espera, é uma venda que outra pessoa está fazendo
          na barraca dela. Garanta agora e comece a produzir ainda hoje.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="my-10"
        >
          <Countdown targetISO={targetDateISO} variant="light" />
        </motion.div>

        <CTAButton
          href={checkoutUrl}
          size="xl"
          hint="🔥 Aproveite o preço promocional de hoje"
          ctaId="final"
        >
          QUERO GARANTIR MINHAS 25 RECEITAS
        </CTAButton>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-creme-100/80"
        >
          <span className="flex items-center gap-1.5">
            <Sparkles className="h-4 w-4 text-mostarda-400" />
            Acesso vitalício
          </span>
          <span className="flex items-center gap-1.5">
            <Sparkles className="h-4 w-4 text-mostarda-400" />
            Garantia de 7 dias
          </span>
          <span className="flex items-center gap-1.5">
            <Sparkles className="h-4 w-4 text-mostarda-400" />
            Compra segura
          </span>
        </motion.p>
      </Section>

      {/* Bandeirinhas decorativas embaixo */}
      <div className="relative">
        <Bandeirinhas
          colors={['vermelho', 'amarelo', 'azul', 'branco']}
          height={56}
        />
      </div>
    </div>
  );
}
