"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Hero() {
  const [counters, setCounters] = useState({ campaigns: 0, roi: 0, pages: 0 });

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const stepTime = duration / steps;

    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;

      setCounters({
        campaigns: Math.round(50 * progress),
        roi: Math.round(320 * progress),
        pages: Math.round(100 * progress),
      });

      if (currentStep >= steps) {
        clearInterval(interval);
      }
    }, stepTime);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.section
      id="hero"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br dark:from-typebot-dark-bg dark:via-typebot-dark-surface dark:to-typebot-dark-card light:from-typebot-light-bg light:via-typebot-light-surface light:to-typebot-light-card dark:text-white light:text-black relative overflow-hidden py-20"
      initial={{ opacity: 0, scale: 0.9, y: 50 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      viewport={{ once: false, amount: 0.3 }}
    >
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 right-10 w-32 h-32 sm:w-64 sm:h-64 bg-gradient-to-r from-typebot-purple to-typebot-pink rounded-full filter blur-3xl animate-float"></div>
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 sm:w-80 sm:h-80 bg-gradient-to-r from-typebot-orange to-typebot-yellow rounded-full filter blur-3xl animate-float hidden sm:block"
          style={{ animationDelay: "4s" }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full text-center relative z-10">
        {/* Avatar with Glow - Reduzido */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <div className="relative inline-block">
            <div className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-full overflow-hidden border-4 border-typebot-purple shadow-glow-lg mx-auto">
              <img
                src="https://via.placeholder.com/150x150/8B5CF6/FFFFFF?text=D"
                alt="Dionata"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -inset-3 bg-gradient-to-r from-typebot-purple/30 to-typebot-pink/30 rounded-full opacity-60 blur-xl animate-glow"></div>
          </div>
        </motion.div>

        {/* Main Title - Reduzido e melhor espaçado */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black mb-4 leading-tight">
            <span className="block dark:text-white light:text-black mb-1">
              GESTOR DE
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-typebot-purple via-typebot-pink to-typebot-blue animate-glow">
              TRÁFEGO
            </span>
            <span className="block dark:text-white light:text-black mt-1">
              PERFORMANCE
            </span>
          </h1>
        </motion.div>

        {/* Subtitle - Mais compacto */}
        <motion.p
          className="text-xl sm:text-2xl lg:text-3xl font-bold dark:text-typebot-dark-text-secondary light:text-typebot-light-text-secondary mb-8 max-w-4xl mx-auto leading-tight"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          Transformo{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-typebot-orange to-typebot-yellow font-black">
            INVESTIMENTOS
          </span>{" "}
          em{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-typebot-green to-typebot-cyan font-black">
            RESULTADOS
          </span>{" "}
          que{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-typebot-pink to-typebot-purple font-black">
            CONVERTEM
          </span>
        </motion.p>

        {/* CTA Buttons - Mais próximos */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <motion.a
            href="#contato"
            className="group relative px-6 py-3 bg-gradient-to-r from-typebot-purple to-typebot-pink dark:text-white light:text-black font-black text-lg rounded-lg transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-glow-lg inline-flex items-center justify-center gap-3 overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="relative z-10">AGENDE REUNIÃO</span>
            <div className="absolute inset-0 bg-gradient-to-r from-typebot-pink to-typebot-purple opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </motion.a>
          <motion.a
            href="#projetos"
            className="px-6 py-3 bg-transparent dark:text-white light:text-black font-black text-lg rounded-lg border-2 dark:border-typebot-purple light:border-typebot-orange transition-all duration-300 hover:dark:bg-typebot-purple hover:light:bg-typebot-orange hover:shadow-glow hover:-translate-y-1 inline-flex items-center justify-center gap-3"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            VER PROJETOS
          </motion.a>
        </motion.div>

        {/* Metrics - Mais compactos */}
        <motion.div
          className="grid grid-cols-3 gap-6 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <div className="text-center group">
            <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-typebot-purple to-typebot-pink mb-1 group-hover:animate-bounce-gentle">
              +{counters.campaigns}
            </div>
            <div className="text-xs sm:text-sm dark:text-typebot-dark-text-secondary light:text-typebot-light-text-secondary font-bold uppercase tracking-wider">
              Campanhas
            </div>
          </div>
          <div className="text-center group">
            <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-typebot-orange to-typebot-yellow mb-1 group-hover:animate-bounce-gentle">
              {counters.roi}%
            </div>
            <div className="text-xs sm:text-sm dark:text-typebot-dark-text-secondary light:text-typebot-light-text-secondary font-bold uppercase tracking-wider">
              ROI Médio
            </div>
          </div>
          <div className="text-center group">
            <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-typebot-green to-typebot-cyan mb-1 group-hover:animate-bounce-gentle">
              +{counters.pages}
            </div>
            <div className="text-xs sm:text-sm dark:text-typebot-dark-text-secondary light:text-typebot-light-text-secondary font-bold uppercase tracking-wider">
              Landing Pages
            </div>
          </div>
        </motion.div>

        {/* Floating Elements - Fora do conteúdo principal e longe do texto */}
        <div className="absolute top-10 left-20 text-2xl sm:text-4xl animate-float opacity-20 sm:opacity-30">
          🚀
        </div>
        <div className="absolute top-10 right-20 text-2xl sm:text-4xl animate-float-delayed opacity-20 sm:opacity-30">
          💰
        </div>
        <div className="absolute bottom-10 left-1/3 text-2xl sm:text-4xl animate-float opacity-15 sm:opacity-25">
          🎯
        </div>
        <div className="absolute bottom-10 right-1/3 text-2xl sm:text-4xl animate-float-delayed opacity-15 sm:opacity-25">
          🔥
        </div>
      </div>
    </motion.section>
  );
}
