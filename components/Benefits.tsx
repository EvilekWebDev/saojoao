'use client';

import { motion } from 'framer-motion';
import {
  ChefHat,
  TrendingUp,
  Snowflake,
  ShoppingBag,
  Zap,
} from 'lucide-react';
import { Section } from './Section';
import { Bandeirinhas } from './Bandeirinhas';

const benefits = [
  {
    icon: ChefHat,
    title: '25 receitas campeãs de venda',
    desc: 'Canjica, pamonha, bolo de milho, pé de moleque, maçã do amor e mais — só o que já provou que vende bem.',
    color: 'from-fogueira-500 to-fogueira-700',
  },
  {
    icon: ShoppingBag,
    title: 'Quantidades certas pra produção em escala',
    desc: 'Ficha técnica pensada pra barraca: quanto comprar, quanto renderiza, quanto cobrar.',
    color: 'from-mostarda-500 to-fogueira-500',
  },
  {
    icon: Snowflake,
    title: 'Dicas de conservação',
    desc: 'Pra você não desperdiçar ingredientes e maximizar o lucro em cima de cada receita.',
    color: 'from-terra-700 to-terra-900',
  },
  {
    icon: TrendingUp,
    title: 'Feitas pra vender, não só pra comer em casa',
    desc: 'Cada receita foi escolhida por giro rápido, baixo custo de produção e aceitação do público.',
    color: 'from-fogueira-600 to-terra-700',
  },
  {
    icon: Zap,
    title: 'Acesso imediato',
    desc: 'Compre agora, comece a produzir hoje. Sem espera, sem enrolação.',
    color: 'from-mostarda-500 to-terra-700',
  },
];

export function Benefits() {
  return (
    <div className="relative bg-creme-50 textura-chita">
      <Bandeirinhas
        colors={['azul', 'branco', 'vermelho', 'amarelo']}
        height={48}
      />

      <Section id="beneficios" className="max-w-6xl mx-auto">
        <div className="mb-12 text-center sm:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block rounded-full bg-fogueira-500 px-4 py-1 text-xs font-bold uppercase tracking-widest text-creme-50"
          >
            O que você vai receber
          </motion.span>

          <h2 className="headline mt-4 font-manuscrita text-terra-800">
            Tudo que você precisa pra lucrar na Festa Junina
          </h2>
          <p className="subheadline mx-auto mt-3 max-w-2xl text-terra-700/80">
            Mais que um livro de receitas: um sistema completo pra você colocar
            a mão na massa e começar a faturar.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {benefits.map((b, idx) => (
            <motion.article
              key={b.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="group relative overflow-hidden rounded-2xl border-2 border-dashed border-fogueira-500/60 bg-creme-50 p-6 shadow-md transition-shadow hover:shadow-cta"
            >
              {/* Ícone com gradiente */}
              <div
                className={`mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${b.color} text-creme-50 shadow-md transition-transform group-hover:scale-110 group-hover:rotate-3`}
                aria-hidden
              >
                <b.icon className="h-7 w-7" strokeWidth={2.2} />
              </div>

              <h3 className="mb-2 text-lg font-extrabold text-terra-800 sm:text-xl">
                {b.title}
              </h3>
              <p className="text-sm leading-relaxed text-terra-700/90 sm:text-base">
                {b.desc}
              </p>

              {/* Detalhe de milho decorativo */}
              <span
                aria-hidden
                className="pointer-events-none absolute -bottom-2 -right-2 text-5xl opacity-10 transition-opacity group-hover:opacity-20"
              >
                🌽
              </span>
            </motion.article>
          ))}
        </div>
      </Section>

      <Bandeirinhas
        colors={['amarelo', 'vermelho', 'branco', 'azul']}
        height={48}
      />
    </div>
  );
}
