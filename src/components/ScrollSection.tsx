"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface SectionProps {
  children: React.ReactNode;
  bgColor?: string;
  id?: string;
  index?: number;
  isHero?: boolean; // Nova prop para identificar a Hero
}

export default function ScrollSection({
  children,
  bgColor = "bg-gray-50",
  id,
  index = 0,
  isHero = false,
}: SectionProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, {
    once: false,
    amount: 0.3, // Mobile: trigger mais cedo para melhor performance
  });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  if (isHero) {
    // Hero section - fixa no topo, sem sobreposição
    return (
      <section
        ref={ref}
        id={id}
        className={`relative h-screen ${bgColor} flex items-center justify-center`}
        style={{ zIndex: 100 }}
      >
        <div className="w-full h-full flex items-center justify-center px-4 sm:px-6 lg:px-8">
          {children}
        </div>
      </section>
    );
  }

  // Seções normais com efeito de sobreposição
  // Efeitos de parallax mais sutis para mobile
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [100, 0, -100]);

  return (
    <>
      {/* Spacer para criar height total em mobile */}
      <div className="h-screen md:h-screen relative" />

      <motion.section
        ref={ref}
        id={id}
        className={`fixed inset-0 ${bgColor} flex items-center justify-center overflow-hidden`}
        style={{
          zIndex: 50 - index, // Invertido: maior index = mais atrás
          scale,
          opacity,
          y,
        }}
        initial={{
          opacity: 0,
          scale: 0.85, // Mobile: escala menor para economizar memória
          y: 80,
        }}
        animate={
          isInView
            ? {
                opacity: 1,
                scale: 1,
                y: 0,
              }
            : {
                opacity: 0,
                scale: 0.85,
                y: 80,
              }
        }
        transition={{
          duration: 0.7, // Mobile: animação um pouco mais rápida
          ease: [0.25, 0.46, 0.45, 0.94], // Curva de ease otimizada para mobile
        }}
      >
        {/* Overlay para melhor legibilidade em mobile */}
        <div className="absolute inset-0 bg-black/5 md:hidden" />

        {/* Conteúdo com padding mobile-first */}
        <div className="relative z-10 w-full h-full flex items-center justify-center px-4 sm:px-6 lg:px-8">
          <motion.div
            className="w-full max-w-7xl mx-auto"
            style={{
              scale: scale,
              opacity: opacity,
              y: y,
            }}
          >
            {children}
          </motion.div>
        </div>
      </motion.section>
    </>
  );
}
