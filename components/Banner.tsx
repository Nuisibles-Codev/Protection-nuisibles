'use client';

import { useEffect, useState } from 'react';
import type React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

const images: string[] = [
  '/image1.png',
  '/image2.png',
  '/image3.png', 
];

export default function Banner({ ratingBadge }: { ratingBadge?: React.ReactNode }) {
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // 5 secondes pour laisser le temps de lire

    return () => clearInterval(interval); 
  }, []);

  return (
    <div className="relative w-full h-[85vh] min-h-[550px] flex items-center justify-center overflow-hidden bg-slate-950 mt-20">
      
      {/* 1. CARROUSEL D'IMAGES EN ARRIÈRE-PLAN (optimisées par next/image : AVIF/WebP, taille adaptée à l'écran) */}
      <div className="absolute inset-0 z-0">
        {images.map((src, index) => (
          <Image
            key={src}
            src={src}
            alt=""
            fill
            sizes="100vw"
            quality={60}
            priority={index === 0}
            loading={index === 0 ? undefined : 'lazy'}
            className={`object-cover object-center transition-opacity duration-700 ${index === currentIndex ? 'opacity-40' : 'opacity-0'}`}
          />
        ))}
        {/* Overlay de dégradé pour garantir le contraste du texte */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/40 to-slate-950/70" />
      </div>

      {/* 2. CONTENU PRINCIPAL (Texte + Boutons) */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 text-center flex flex-col items-center">
        
        {/* Badge Certibiocide */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 max-w-[200px] sm:max-w-[260px]"
        >
          <Image
            src="/garantie.png"
            alt="Garantie certibiocide contre les nuisibles"
            title="Garantie Certibiocide"
            width={260}
            height={100}
            priority
            className="w-full h-auto object-contain drop-shadow-md"
          />
        </motion.div>

        {/* Titre H1 pour le SEO */}
        <h1
          className="text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-none uppercase mb-4"
        >
          Dératisation &amp; désinsectisation <br />
          <span className="text-brand-red">à Perpignan et dans le 66</span>
        </h1>

        <p
          className="text-slate-200 text-base sm:text-xl max-w-2xl font-medium mb-10 drop-shadow-sm leading-relaxed"
        >
          Rats, souris, cafards, punaises de lit, guêpes, frelons et dépigeonnage : des solutions adaptées à chaque problème dans les Pyrénées-Orientales. Devis gratuit.
        </p>

        {/* LES BOUTONS D'ACTION (CTA) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col xs:flex-row items-center justify-center gap-4 w-full sm:w-auto"
        >
          <Link 
            href="/contact#devis"
            className="w-full xs:w-auto bg-brand-red hover:bg-red-700 text-white font-black text-sm sm:text-base px-8 py-4 rounded-xl shadow-xl shadow-brand-red/30 transition-all uppercase tracking-wider text-center"
          > 
            Devis gratuit
          </Link>
          
          <a
            href="tel:+33757516414"
            className="w-full xs:w-auto bg-white hover:bg-slate-100 text-slate-900 font-black text-sm sm:text-base px-8 py-4 rounded-xl shadow-xl transition-all text-center whitespace-nowrap"
          >
            📞 07 57 51 64 14
          </a>
        </motion.div>

        {ratingBadge && <div className="mt-6">{ratingBadge}</div>}
      </div>
    </div>
  );
}