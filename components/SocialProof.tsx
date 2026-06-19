'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import { Section } from './Section';
import { Bandeirinhas } from './Bandeirinhas';

const testimonials = [
  {
    name: 'Ana Paula, 38 anos',
    role: 'Barraca em João Pessoa',
    photo: '/images/cliente-1.jpg',
    rating: 5,
    text: 'Fiz várias receitas do ebook para vender na festa da escola dos meus filhos e fiquei surpresa com o resultado. Consegui vender tudo antes do fim da noite e ainda recebi encomendas para o fim de semana!',
  },
  {
    name: 'Juliana M., 42 anos',
    role: 'Barraca em Boa Ventura',
    photo: '/images/cliente-2.jpg',
    rating: 5,
    text: 'Gostei porque as receitas são simples e os ingredientes são fáceis de encontrar. Com pouca coisa já consegui montar uma mesa de doces juninos e tive um lucro muito maior do que imaginava.',
  },
  {
    name: 'Carla Santos, 35 anos',
    role: 'Barraca em Caldas Novas',
    photo: '/images/cliente-3.jpg',
    rating: 5,
    text: 'Eu nunca tinha vendido comida antes. Segui as dicas de precificação e divulgação e consegui fazer uma renda extra nas festas de São João do meu bairro. Valeu cada centavo.',
  },
];

export function SocialProof() {
  return (
    <div className="relative bg-creme-100 textura-chita">
      <Bandeirinhas
        colors={['branco', 'vermelho', 'amarelo', 'azul']}
        height={48}
      />

      <Section id="depoimentos" className="max-w-6xl mx-auto">
        <div className="mb-10 text-center sm:mb-14">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block rounded-full bg-terra-800 px-4 py-1 text-xs font-bold uppercase tracking-widest text-creme-50"
          >
            Quem já usou, aprovou
          </motion.span>
          <h2 className="headline mt-4 font-manuscrita text-terra-800">
            O que dizem nossas alunas
          </h2>
          <p className="subheadline mx-auto mt-3 max-w-2xl text-terra-700/80">
            Histórias reais de quem aplicou as receitas e viu a diferença na
            barraca nesse São João.
          </p>
        </div>

        {/* Vídeo de depoimento em destaque */}

        {/* Cards de depoimento */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, idx) => (
            <motion.figure
              key={`${t.name}-${idx}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -4 }}
              className="relative flex flex-col rounded-2xl border-2 border-dashed border-terra-700/40 bg-creme-50 p-6 shadow-md"
            >
              <Quote
                aria-hidden
                className="absolute -top-3 left-6 h-7 w-7 fill-mostarda-500 text-mostarda-500"
              />

              {/* Estrelas */}
              <div className="mb-3 flex gap-1" aria-label={`${t.rating} de 5 estrelas`}>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="estrela h-5 w-5"
                    fill="currentColor"
                    strokeWidth={0}
                  />
                ))}
              </div>

              <blockquote className="mb-4 flex-1 text-sm italic leading-relaxed text-terra-800 sm:text-base">
                {t.text}
              </blockquote>

              <figcaption className="flex items-center gap-3 border-t border-fogueira-500/30 pt-4">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-fogueira-500 bg-creme-200">
                  <Image
                    src={t.photo}
                    alt={`Foto de ${t.name}`}
                    fill
                    sizes="48px"
                    className="object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="text-left">
                  <p className="text-sm font-extrabold text-terra-900">{t.name}</p>
                  <p className="text-xs text-terra-700/80">{t.role}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </Section>

      <Bandeirinhas
        colors={['azul', 'amarelo', 'vermelho', 'branco']}
        height={48}
      />
    </div>
  );
}
