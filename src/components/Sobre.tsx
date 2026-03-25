"use client";

import { motion } from "framer-motion";

export default function Sobre() {
  return (
    <motion.section
      id="sobre"
      className="h-screen w-full flex items-start justify-center bg-gradient-to-br dark:from-typebot-dark-surface dark:via-typebot-dark-card dark:to-typebot-dark-border light:from-typebot-light-surface light:via-typebot-light-card light:to-typebot-light-border dark:text-white light:text-black relative overflow-hidden pt-20 pb-8"
      initial={{ opacity: 0, scale: 0.9, y: 50 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      viewport={{ once: false, amount: 0.3 }}
    >
      {/* Background Effects */}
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
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-typebot-purple via-typebot-pink to-typebot-blue">
              SOBRE MIM
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-typebot-purple to-typebot-pink mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* About Text */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            <div className="space-y-4">
              <p className="text-2xl lg:text-3xl font-bold dark:text-typebot-dark-text light:text-typebot-light-text leading-tight">
                ESPECIALISTA EM TRANSFORMAR{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-typebot-orange to-typebot-yellow">
                  DADOS
                </span>{" "}
                EM{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-typebot-green to-typebot-cyan">
                  RESULTADOS
                </span>
              </p>
              <div className="space-y-4 text-lg lg:text-xl dark:text-typebot-dark-text-secondary light:text-typebot-light-text-secondary leading-relaxed">
                <p>
                  Com anos de experiência em marketing digital, especializo-me
                  em criar estratégias de performance que geram resultados{" "}
                  <span className="text-typebot-orange font-black">
                    MENSURÁVEIS
                  </span>
                  .
                </p>
                <p>
                  Meu foco é otimizar cada centavo investido em campanhas,
                  transformando visitantes em clientes e dados em insights{" "}
                  <span className="text-typebot-purple font-black">
                    ACIONÁVEIS
                  </span>
                  .
                </p>
                <p>
                  Combino análise técnica profunda com criatividade para
                  construir funis de vendas eficientes e landing pages que não
                  apenas atraem atenção, mas{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-typebot-pink to-typebot-purple font-black">
                    CONVERTEM
                  </span>
                  .
                </p>
              </div>
            </div>
          </motion.div>

          {/* Skills Grid */}
          <motion.div
            className="grid grid-cols-2 gap-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            {[
              {
                name: "Google Ads",
                icon: "🎯",
                color: "from-typebot-purple to-typebot-pink",
              },
              {
                name: "Meta Ads",
                icon: "📱",
                color: "from-typebot-blue to-typebot-cyan",
              },
              {
                name: "Analytics",
                icon: "📊",
                color: "from-typebot-green to-typebot-cyan",
              },
              {
                name: "CRO",
                icon: "🎨",
                color: "from-typebot-orange to-typebot-yellow",
              },
              {
                name: "Web Design",
                icon: "💻",
                color: "from-typebot-pink to-typebot-purple",
              },
              {
                name: "Funil de Vendas",
                icon: "🔥",
                color: "from-typebot-red to-typebot-orange",
              },
            ].map((skill, index) => (
              <motion.div
                key={skill.name}
                className="dark:bg-typebot-dark-card/50 light:bg-typebot-light-card/50 backdrop-blur-sm p-6 rounded-2xl dark:border dark:border-typebot-dark-border/40 light:border light:border-typebot-light-border/40 flex flex-col items-center text-center transition-all duration-300 hover:transform hover:-translate-y-2 hover:shadow-glow-lg hover:dark:border-typebot-purple/60 hover:light:border-typebot-orange/60 group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: false, amount: 0.3 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div
                  className={`w-16 h-16 bg-gradient-to-r ${skill.color} rounded-2xl flex items-center justify-center dark:text-white light:text-black text-2xl mb-3 group-hover:animate-bounce-gentle shadow-glow`}
                >
                  <span>{skill.icon}</span>
                </div>
                <span className="font-black text-base dark:text-white light:text-black group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-typebot-purple group-hover:to-typebot-pink transition-all duration-300">
                  {skill.name}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Bottom Statement */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <div className="inline-block px-6 py-3 bg-gradient-to-r from-typebot-purple/20 to-typebot-pink/20 backdrop-blur-sm rounded-full border border-typebot-purple/30">
            <p className="text-xl lg:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-typebot-purple to-typebot-pink">
              NÃO APENAS ATRAIO ATENÇÃO - EU CONVERTO!
            </p>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
