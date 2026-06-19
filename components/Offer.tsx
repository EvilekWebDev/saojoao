'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, Sparkles, ShieldCheck, Clock } from 'lucide-react';
import { Section } from './Section';
import { CTAButton } from './CTAButton';
import { Bandeirinhas } from './Bandeirinhas';

interface OfferProps {
  checkoutUrl: string;
  /** Preço "de" pra ancoragem (ex: "R$ 97,00") */
  oldPrice: string;
  /** Preço atual (ex: "R$ 6,90") */
  newPrice: string;
}

const offerItems = [
  '25 receitas campeãs de venda testadas em barraca',
  'Ficha técnica com quantidades pra produção em escala',
  'Dicas de conservação pra reduzir desperdício',
  'Estratégias de precificação pra maximizar lucro',
  'Acesso imediato em qualquer dispositivo',
];

export function Offer({ checkoutUrl, oldPrice, newPrice }: OfferProps) {
  return (
    <div className="relative bg-creme-50">
      <Bandeirinhas
        colors={['vermelho', 'amarelo', 'azul', 'branco']}
        height={48}
      />

      <Section id="oferta" className="max-w-4xl mx-auto">
        <div className="mb-10 text-center sm:mb-12">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block rounded-full bg-mostarda-500 px-4 py-1 text-xs font-bold uppercase tracking-widest text-terra-900"
          >
            Oferta especial
          </motion.span>
          <h2 className="headline mt-4 font-manuscrita text-terra-800">
            Garanta hoje por um preço que não se repete
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="card-promo relative overflow-hidden rounded-3xl p-6 shadow-2xl sm:p-10"
        >
          {/* Selo "oferta limitada" */}
          <motion.div
            initial={{ rotate: -8, opacity: 0 }}
            whileInView={{ rotate: -8, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="absolute -right-6 top-6 z-10 rotate-[-8deg] rounded-2xl bg-fogueira-600 px-4 py-2 text-sm font-extrabold uppercase tracking-widest text-creme-50 shadow-lg sm:text-base"
          >
            🔥 Promoção relâmpago
          </motion.div>

          <h3 className="text-center font-manuscrita text-3xl text-terra-800 sm:text-4xl">
            Pacote 25 Receitas Juninas
          </h3>

          {/* Bloco de preço com ancoragem */}
          <div className="my-8 flex flex-col items-center text-center">
            <span className="text-base font-medium text-terra-700/70 line-through sm:text-lg">
              De {oldPrice}
            </span>
            <span className="mt-1 text-xs font-bold uppercase tracking-widest text-terra-700/80 sm:text-sm">
              por apenas
            </span>
            <motion.span
              initial={{ scale: 0.9 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{
                type: 'spring',
                stiffness: 200,
                damping: 12,
                delay: 0.2,
              }}
              className="font-manuscrita text-6xl text-fogueira-600 sm:text-7xl"
            >
              {newPrice}
            </motion.span>
            <span className="mt-1 text-sm font-semibold text-terra-700/80 sm:text-base">
              à vista no checkout seguro
            </span>
          </div>

          {/* Lista do que está incluso */}
          <ul className="mx-auto mb-6 grid max-w-xl gap-3">
            {offerItems.map((item, idx) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 + idx * 0.06 }}
                className="flex items-start gap-3"
              >
                <CheckCircle2
                  className="mt-0.5 h-6 w-6 shrink-0 text-mostarda-500"
                  strokeWidth={2.5}
                />
                <span className="text-sm font-semibold text-terra-800 sm:text-base">
                  {item}
                </span>
              </motion.li>
            ))}
          </ul>

          {/* Linha divisória chita */}
          <div className="linha-chita my-8 rounded-full" />

          {/* Aviso sobre opções extras no checkout (sem detalhar — nativo Cackto) */}
          <p className="mb-6 text-center text-sm text-terra-700/80 sm:text-base">
            <Sparkles className="mr-1 inline h-4 w-4 text-mostarda-500" />
            Ao finalizar a compra, você verá opções extras de complemento pra
            turbinar ainda mais suas vendas.
          </p>

          {/* CTA */}
          <CTAButton
            href={checkoutUrl}
            size="xl"
            hint="👇 Clique agora e comece HOJE"
            ctaId="offer"
          >
            QUERO COMPRAR AGORA
          </CTAButton>

          {/* Selos de confiança */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold text-terra-700/80 sm:text-sm">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-mostarda-500" />
              Pagamento 100% seguro
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-mostarda-500" />
              Acesso imediato
            </span>
          </div>
        </motion.div>
      </Section>

      <Bandeirinhas
        colors={['amarelo', 'azul', 'branco', 'vermelho']}
        height={48}
      />
    </div>
  );
}
