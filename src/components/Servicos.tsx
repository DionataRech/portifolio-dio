"use client";

import { motion } from "framer-motion";

export default function Servicos() {
  const services = [
    {
      title: "TRÁFEGO PAGO",
      description: "Levo clientes qualificados para seu negócio todos os dias",
      features: [
        "Anúncios no Google",
        "Facebook e Instagram",
        "LinkedIn Ads",
        "TikTok para vendas",
      ],
      icon: "🚀",
      color: "from-typebot-purple to-typebot-pink",
    },
    {
      title: "CONVERSÃO",
      description: "Transformo visitantes em compradores reais",
      features: [
        "Testes A/B",
        "Mapas de calor",
        "Pesquisa de usuários",
        "Funil de vendas",
      ],
      icon: "🎯",
      color: "from-typebot-orange to-typebot-yellow",
    },
    {
      title: "PÁGINAS DE VENDAS",
      description: "Crio sites que vendem 24 horas por dia",
      features: [
        "Design responsivo",
        "Textos persuasivos",
        "Formulários fáceis",
        "Integrações",
      ],
      icon: "💻",
      color: "from-typebot-green to-typebot-cyan",
    },
    {
      title: "ANÁLISE DE RESULTADOS",
      description: "Mostro exatamente o que está funcionando e o que não está",
      features: [
        "Relatórios claros",
        "Retorno sobre investimento",
        "Métricas importantes",
        "Dados fáceis",
      ],
      icon: "📊",
      color: "from-typebot-blue to-typebot-purple",
    },
  ];

  return (
    <motion.section
      id="servicos"
      className="min-h-screen w-full flex items-start justify-center bg-gradient-to-br dark:from-typebot-dark-card dark:via-typebot-dark-border dark:to-typebot-dark-bg light:from-typebot-light-card light:via-typebot-light-border light:to-typebot-light-bg dark:text-white light:text-black relative overflow-hidden py-20"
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
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-typebot-orange via-typebot-yellow to-typebot-green">
              SERVIÇOS
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-typebot-orange to-typebot-yellow mx-auto rounded-full"></div>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="group relative"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: false, amount: 0.3 }}
              whileHover={{ y: -10 }}
            >
              <div className="dark:bg-typebot-dark-surface/50 light:bg-typebot-light-surface/50 backdrop-blur-sm p-6 sm:p-8 rounded-2xl dark:border dark:border-typebot-dark-border/40 light:border light:border-typebot-light-border/40 h-full transition-all duration-300 hover:dark:border-typebot-orange/60 hover:light:border-typebot-purple/60 hover:shadow-glow-lg flex flex-col">
                {/* Icon */}
                <div
                  className={`w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center text-3xl sm:text-4xl mb-6 group-hover:animate-bounce-gentle shadow-glow`}
                >
                  <span>{service.icon}</span>
                </div>

                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-black mb-4 dark:text-white light:text-black group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-typebot-orange group-hover:to-typebot-yellow transition-all duration-300">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="dark:text-typebot-dark-text-secondary light:text-typebot-light-text-secondary mb-6 leading-relaxed text-sm sm:text-lg flex-grow">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 sm:space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className="flex items-center gap-2 text-sm dark:text-typebot-dark-text light:text-typebot-light-text"
                    >
                      <div className="w-2 h-2 bg-gradient-to-r from-typebot-orange to-typebot-yellow rounded-full"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <motion.a
            href="#contato"
            className="inline-block px-12 py-6 bg-gradient-to-r from-typebot-orange to-typebot-yellow text-black font-black text-xl rounded-2xl transition-all duration-300 hover:transform hover:-translate-y-2 hover:shadow-glow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            FALAR COM ESPECIALISTA
          </motion.a>
        </motion.div>
      </div>
    </motion.section>
  );
}
