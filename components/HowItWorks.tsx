'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { Section } from './Section';

export function HowItWorks() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    const v = document.getElementById('criativo-video') as HTMLVideoElement | null;
    if (!v) return;
    if (v.paused) {
      v.play();
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = document.getElementById('criativo-video') as HTMLVideoElement | null;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  return (
    <div className="relative bg-gradient-to-b from-terra-900 via-terra-800 to-terra-900 py-12 sm:py-20">
      {/* Fogueira glow no fundo */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fogueira-500/20 blur-3xl"
      />

      <Section flush={false} className="relative max-w-5xl mx-auto">
        <div className="mb-8 text-center sm:mb-12">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block rounded-full bg-mostarda-500 px-4 py-1 text-xs font-bold uppercase tracking-widest text-terra-900"
          >
            Veja na prática
          </motion.span>
          <h2 className="headline mt-4 font-manuscrita text-creme-50">
            Veja como funciona
          </h2>
          <p className="subheadline mx-auto mt-3 max-w-2xl text-creme-100/90">
            Um vídeo rápido mostrando exatamente o que você vai receber e como
            aplicar as receitas pra começar a lucrar já nesse São João.
          </p>
        </div>

        {/* Player de vídeo com moldura temática */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto max-w-4xl"
        >
          {/* Moldura chita externa */}
          <div className="absolute -inset-3 -z-10 rounded-3xl bg-chita opacity-90" />
          <div className="absolute -inset-1.5 -z-10 rounded-2xl bg-terra-800" />

          <div className="relative aspect-video overflow-hidden rounded-xl bg-terra-900 shadow-2xl">
            <video
              id="criativo-video"
              poster="/images/criativo-fallback.jpg"
              playsInline
              preload="metadata"
              loading="lazy"
              className="h-full w-full object-cover"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            >
              <source src="/videos/criativo.mp4" type="video/mp4" />
              Seu navegador não suporta vídeo HTML5.
            </video>

            {/* Controles custom sobre o vídeo */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.button
                type="button"
                onClick={togglePlay}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                aria-label={isPlaying ? 'Pausar vídeo' : 'Reproduzir vídeo'}
                className={`flex h-20 w-20 items-center justify-center rounded-full bg-fogueira-500/90 text-creme-50 shadow-cta backdrop-blur transition-opacity ${
                  isPlaying ? 'opacity-0 hover:opacity-100' : 'opacity-100'
                }`}
              >
                {isPlaying ? (
                  <Pause className="h-9 w-9" fill="currentColor" />
                ) : (
                  <Play className="h-9 w-9 translate-x-0.5" fill="currentColor" />
                )}
              </motion.button>
            </div>

            {/* Botão de mute */}
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Ativar som' : 'Silenciar'}
              className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-terra-900/80 text-creme-50 backdrop-blur transition hover:bg-terra-900"
            >
              {isMuted ? (
                <VolumeX className="h-5 w-5" />
              ) : (
                <Volume2 className="h-5 w-5" />
              )}
            </button>
          </div>
        </motion.div>
      </Section>
    </div>
  );
}
