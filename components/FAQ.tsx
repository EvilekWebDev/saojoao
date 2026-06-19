'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import { Section } from './Section';

const faqs = [
  {
    q: 'Como vou receber o produto depois da compra?',
    a: 'Imediatamente após a confirmação do pagamento, você recebe o acesso por e-mail com link direto pra baixar ou acessar online. É só abrir e começar a usar — sem espera.',
  },
  {
    q: 'Em qual formato vem o material?',
    a: 'Você recebe um PDF otimado, leve, com fotos e passo a passo detalhado. Funciona em qualquer leitor de PDF do seu celular ou computador, mesmo offline depois de baixar.',
  },
  {
    q: 'Funciona em qualquer dispositivo?',
    a: 'Sim. Celular Android, iPhone, tablet, notebook, desktop — qualquer aparelho com leitor de PDF ou acesso à internet. As receitas foram feitas pra serem consultadas ali na hora, na cozinha ou na barraca.',
  },
  {
    q: 'Tem garantia?',
    a: 'Sim, 7 dias de garantia incondicional. Se por qualquer motivo você não gostar do material, basta pedir o reembolso em até 7 dias após a compra e devolvemos 100% do seu investimento. Sem burocracia.',
  },
  {
    q: 'Por quanto tempo terei acesso?',
    a: 'O acesso ao material é vitalício. Compre uma vez e consulte sempre que precisar — não só nesse São João, mas em todos os próximos, inclusive pra outras festas sazonais em que essas receitas rendem muito.',
  },
];

export function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="bg-creme-100 textura-chita">
      <Section id="faq" className="max-w-3xl mx-auto">
        <div className="mb-10 text-center sm:mb-14">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full bg-terra-800 px-4 py-1 text-xs font-bold uppercase tracking-widest text-creme-50"
          >
            <HelpCircle className="h-4 w-4" />
            Perguntas frequentes
          </motion.span>
          <h2 className="headline mt-4 font-manuscrita text-terra-800">
            Ainda tem dúvida?
          </h2>
          <p className="subheadline mx-auto mt-3 max-w-2xl text-terra-700/80">
            Aqui estão as respostas pras perguntas mais comuns das nossas
            alunas.
          </p>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {faqs.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <motion.div
                key={item.q}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="overflow-hidden rounded-2xl border-2 border-dashed border-fogueira-500/50 bg-creme-50 shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${idx}`}
                  className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left transition-colors hover:bg-creme-100 sm:px-6 sm:py-5"
                >
                  <span className="text-base font-extrabold text-terra-900 sm:text-lg">
                    {item.q}
                  </span>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-fogueira-500 text-creme-50 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden
                  >
                    {isOpen ? (
                      <Minus className="h-5 w-5" strokeWidth={3} />
                    ) : (
                      <Plus className="h-5 w-5" strokeWidth={3} />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${idx}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-fogueira-500/30 px-5 pb-5 pt-4 text-sm leading-relaxed text-terra-700 sm:px-6 sm:pb-6 sm:text-base">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </Section>
    </div>
  );
}
