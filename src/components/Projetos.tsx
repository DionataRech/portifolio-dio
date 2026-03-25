"use client";

import { motion } from "framer-motion";

export default function Projetos() {
  const projects = [
    {
      title: "E-commerce Fashion",
      description:
        "Aumentei as vendas em 340% com otimizacao de campanhas e landing pages",
      metrics: ["+340% Vendas", "+280% ROI", "-45% CPA"],
      image: "🛍️",
      color: "from-typebot-purple to-typebot-pink",
    },
    {
      title: "SaaS B2B",
      description:
        "Escalamos o numero de leads qualificados em 500% com automacao",
      metrics: ["+500% Leads", "+320% ROI", "-60% CPL"],
      image: "💼",
      color: "from-typebot-blue to-typebot-cyan",
    },
    {
      title: "Ecommerce de Cosmeticos",
      description:
        "Transformamos o trafego pago em vendas recorrentes com estrategia de funil",
      metrics: ["+280% Vendas", "+190% ROI", "-35% CPA"],
      image: "💄",
      color: "from-typebot-orange to-typebot-yellow",
    },
  ];

  return (
    <motion.section
      id="projetos"
      className="min-h-screen w-full flex items-start justify-center bg-gradient-to-br dark:from-typebot-dark-bg dark:via-typebot-dark-surface dark:to-typebot-dark-card light:from-typebot-light-bg light:via-typebot-light-surface light:to-typebot-light-card dark:text-white light:text-black relative overflow-hidden py-20"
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

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-typebot-blue via-typebot-cyan to-typebot-orange">
              PROJETOS IMPRESSIONANTES
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-typebot-blue to-typebot-cyan mx-auto rounded-full"></div>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="group relative dark:bg-typebot-dark-surface/50 light:bg-typebot-light-surface/50 backdrop-blur-sm dark:border dark:border-typebot-dark-border/40 light:border light:border-typebot-light-border/40 rounded-3xl overflow-hidden transition-all duration-300 hover:shadow-glow-lg hover:transform hover:-translate-y-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              viewport={{ once: false, amount: 0.3 }}
              whileHover={{ scale: 1.02 }}
            >
              <div
                className={`h-48 bg-gradient-to-r ${project.color} flex items-center justify-center text-6xl`}
              >
                {project.image}
              </div>

              <div className="p-6">
                <h3 className="text-xl font-black mb-3 dark:text-white light:text-black">
                  {project.title}
                </h3>
                <p className="dark:text-typebot-dark-text-secondary light:text-typebot-light-text-secondary mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.metrics.map((metric, metricIndex) => (
                    <span
                      key={metricIndex}
                      className="px-3 py-1 bg-gradient-to-r from-typebot-green to-typebot-cyan text-black text-sm font-black rounded-full"
                    >
                      {metric}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <motion.a
            href="#contato"
            className="inline-block px-12 py-6 bg-gradient-to-r from-typebot-blue to-typebot-purple dark:text-white light:text-black font-black text-xl rounded-2xl transition-all duration-300 hover:transform hover:-translate-y-2 hover:shadow-glow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            VER MAIS PROJETOS
          </motion.a>
        </motion.div>
      </div>
    </motion.section>
  );
}
