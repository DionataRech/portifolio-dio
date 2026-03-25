"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Depoimentos() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "Ana Silva",
      role: "CEO - TechStart",
      content: "Transformou completamente nossos resultados.",
      avatar: "👩‍💼",
      metrics: {
        increase: "+300%",
        period: "30 dias",
        result: "ROI 5x",
      },
    },
    {
      name: "Carlos Santos",
      role: "Diretor de Marketing",
      content: "Profissionalismo e expertise que fazem a diferenca.",
      avatar: "👨‍💼",
      metrics: {
        increase: "+250%",
        period: "60 dias",
        result: "CAC -60%",
      },
    },
    {
      name: "Mariana Costa",
      role: "Fundadora - BeautyShop",
      content: "Finalmente encontrei alguem que entende de verdade.",
      avatar: "👩‍💼",
      metrics: {
        increase: "+400%",
        period: "45 dias",
        result: "LTV 3x",
      },
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.section
      id="depoimentos"
      className="h-screen w-full flex items-center justify-center bg-gradient-to-br dark:from-typebot-dark-bg dark:via-typebot-dark-surface dark:to-typebot-dark-card light:from-typebot-light-bg light:via-typebot-light-surface light:to-typebot-light-card dark:text-white light:text-black relative overflow-hidden pt-20 pb-0"
      initial={{ opacity: 0, scale: 0.9, y: 50 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      viewport={{ once: false, amount: 0.3 }}
    >
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 right-10 w-32 h-32 sm:w-64 sm:h-64 bg-gradient-to-r from-typebot-pink to-typebot-purple rounded-full filter blur-3xl animate-float"></div>
      </div>

      {/* Floating Icons - Fora do conteúdo principal */}
      <div className="absolute top-10 left-10 text-2xl sm:text-3xl animate-float opacity-20 sm:opacity-30">
        🚀
      </div>
      <div className="absolute top-10 right-10 text-2xl sm:text-3xl animate-float-delayed opacity-20 sm:opacity-30">
        💰
      </div>
      <div className="absolute bottom-10 left-1/4 text-2xl sm:text-3xl animate-float opacity-15 sm:opacity-25">
        🎯
      </div>
      <div className="absolute bottom-10 right-1/4 text-2xl sm:text-3xl animate-float-delayed opacity-15 sm:opacity-25">
        🔥
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <motion.div
          className="text-center mb-16 sm:mb-20 lg:mb-24"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-typebot-purple via-typebot-pink to-typebot-blue">
              RESULTADOS QUE FALAM
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-typebot-purple to-typebot-pink mx-auto rounded-full"></div>
        </motion.div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <div className="dark:bg-typebot-dark-surface/50 light:bg-typebot-light-surface/50 backdrop-blur-sm border dark:border-typebot-dark-border/40 light:border-typebot-light-border/40 rounded-3xl p-3 sm:p-4 lg:p-6 shadow-glow-lg">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="grid md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 items-center"
              >
                <div className="text-center md:text-left space-y-4">
                  <div className="text-3xl sm:text-4xl lg:text-5xl mb-3 sm:mb-4">
                    {testimonials[currentIndex].avatar}
                  </div>
                  <h3 className="text-lg sm:text-xl lg:text-2xl font-black dark:text-white light:text-black">
                    {testimonials[currentIndex].name}
                  </h3>
                  <p className="dark:text-typebot-orange light:text-typebot-orange font-semibold">
                    {testimonials[currentIndex].role}
                  </p>
                </div>

                <div className="space-y-2 sm:space-y-3 lg:space-y-4">
                  <blockquote className="text-lg sm:text-xl dark:text-typebot-dark-text-secondary light:text-typebot-light-text-secondary leading-relaxed">
                    "{testimonials[currentIndex].content}"
                  </blockquote>

                  <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-4 dark:border-t dark:border-typebot-dark-border/20 light:border-t light:border-typebot-light-border/20">
                    <div className="text-center">
                      <div className="text-lg sm:text-xl font-black dark:text-typebot-green light:text-typebot-green">
                        {testimonials[currentIndex].metrics.increase}
                      </div>
                      <p className="text-sm dark:text-typebot-dark-text-secondary light:text-typebot-light-text-secondary">
                        Aumento
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="text-lg sm:text-xl font-black dark:text-typebot-blue light:text-typebot-blue">
                        {testimonials[currentIndex].metrics.period}
                      </div>
                      <p className="text-sm dark:text-typebot-dark-text-secondary light:text-typebot-light-text-secondary">
                        Periodo
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="text-lg sm:text-xl font-black dark:text-typebot-purple light:text-typebot-purple">
                        {testimonials[currentIndex].metrics.result}
                      </div>
                      <p className="text-sm dark:text-typebot-dark-text-secondary light:text-typebot-light-text-secondary">
                        Resultado
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-center mt-2 sm:mt-3 lg:mt-4 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "bg-gradient-to-r from-typebot-orange to-typebot-yellow scale-125"
                    : "dark:bg-typebot-dark-border/60 light:bg-typebot-light-border/60 hover:dark:bg-typebot-dark-border/80 hover:light:bg-typebot-light-border/80"
                }`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
