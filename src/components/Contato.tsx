"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Contato() {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    telefone: "",
    preferencias: {
      whatsapp: true,
      ligacao: false,
      video: false,
      email: false,
    },
    mensagem: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.nome.trim()) {
      newErrors.nome = "Este campo e obrigatorio";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Este campo e obrigatorio";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Por favor, insira um email valido";
    }

    if (!formData.telefone.trim()) {
      newErrors.telefone = "Este campo e obrigatorio";
    } else if (!/^\(\d{2}\) \d{5}-\d{4}$/.test(formData.telefone)) {
      newErrors.telefone = "Formato: (51) 98111-9685";
    }

    if (!formData.mensagem.trim()) {
      newErrors.mensagem = "Este campo e obrigatorio";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      // Enviar para Formspree
      const response = await fetch("https://formspree.io/f/xzdkbdaq", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nome: formData.nome,
          email: formData.email,
          telefone: formData.telefone,
          preferencias: formData.preferencias,
          mensagem: formData.mensagem,
          _subject: `Novo contato do portfólio: ${formData.nome}`,
          _replyto: formData.email, // Para responder diretamente ao cliente
        }),
      });

      if (response.ok) {
        // Sucesso real
        setShowSuccess(true);
        setFormData({
          nome: "",
          email: "",
          telefone: "",
          preferencias: {
            whatsapp: true,
            ligacao: false,
            video: false,
            email: false,
          },
          mensagem: "",
        });

        // Eventos de Analytics
        if (typeof window !== "undefined") {
          // Meta Pixel - FormSubmit
          if ((window as any).fbq) {
            (window as any).fbq("track", "Lead", {
              content_name: "Formulário de Contato",
              content_category: "Lead Generation",
            });
          }

          // Google Analytics - FormSubmit
          if ((window as any).gtag) {
            (window as any).gtag("event", "generate_lead", {
              event_category: "engagement",
              event_label: "Formulário de Contato",
            });
          }
        }

        // Esconder sucesso após 5 segundos
        setTimeout(() => setShowSuccess(false), 5000);
      } else {
        // Erro
        alert("Ocorreu um erro ao enviar a mensagem. Tente novamente.");
      }
    } catch (error) {
      // Erro de rede
      alert("Ocorreu um erro ao enviar a mensagem. Tente novamente.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const target = e.target as HTMLInputElement;
    const { name, value, type, checked } = target;

    if (type === "checkbox") {
      setFormData((prev) => ({
        ...prev,
        preferencias: {
          ...prev.preferencias,
          [name]: checked,
        },
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  return (
    <motion.section
      id="contato"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br dark:from-typebot-dark-bg dark:via-typebot-dark-surface dark:to-typebot-dark-card light:from-typebot-light-bg light:via-typebot-light-surface light:to-typebot-light-card dark:text-white light:text-black relative overflow-hidden py-20"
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

      <div className="max-w-4xl mx-auto px-6 w-full relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-typebot-orange via-typebot-yellow to-typebot-green">
              VAMOS CONVERSAR
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-typebot-orange to-typebot-yellow mx-auto rounded-full"></div>
        </motion.div>

        <motion.div
          className="grid lg:grid-cols-2 gap-12 items-start"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-black dark:text-white light:text-black mb-4">
                Pronto para transformar seus resultados?
              </h3>
              <p className="dark:text-typebot-dark-text-secondary light:text-typebot-light-text-secondary text-lg leading-relaxed">
                Me envie uma mensagem e vamos discutir como posso ajudar seu
                negocio a alcancar o proximo nivel.
              </p>
            </div>

            <div className="space-y-6"></div>
          </div>

          <motion.form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <input
                type="text"
                name="nome"
                value={formData.nome}
                onChange={handleChange}
                placeholder="Seu nome"
                className={`w-full px-6 py-4 dark:bg-typebot-dark-surface/50 light:bg-typebot-light-surface/50 backdrop-blur-sm dark:border dark:border-typebot-dark-border/40 light:border light:border-typebot-light-border/40 rounded-2xl dark:text-white light:text-black dark:placeholder-typebot-dark-text-secondary light:placeholder-typebot-light-text-secondary transition-all duration-300 focus:dark:border-typebot-orange focus:light:border-typebot-orange focus:shadow-glow focus:outline-none ${errors.nome ? "border-red-500" : ""}`}
              />
              {errors.nome && (
                <p className="text-red-500 text-sm mt-2">{errors.nome}</p>
              )}
            </div>

            <div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Seu email"
                className={`w-full px-6 py-4 dark:bg-typebot-dark-surface/50 light:bg-typebot-light-surface/50 backdrop-blur-sm dark:border dark:border-typebot-dark-border/40 light:border light:border-typebot-light-border/40 rounded-2xl dark:text-white light:text-black dark:placeholder-typebot-dark-text-secondary light:placeholder-typebot-light-text-secondary transition-all duration-300 focus:dark:border-typebot-orange focus:light:border-typebot-orange focus:shadow-glow focus:outline-none ${errors.email ? "border-red-500" : ""}`}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-2">{errors.email}</p>
              )}
            </div>

            <div>
              <input
                type="tel"
                name="telefone"
                value={formData.telefone}
                onChange={handleChange}
                placeholder="(51) 98111-9685"
                className={`w-full px-6 py-4 dark:bg-typebot-dark-surface/50 light:bg-typebot-light-surface/50 backdrop-blur-sm dark:border dark:border-typebot-dark-border/40 light:border light:border-typebot-light-border/40 rounded-2xl dark:text-white light:text-black dark:placeholder-typebot-dark-text-secondary light:placeholder-typebot-light-text-secondary transition-all duration-300 focus:dark:border-typebot-orange focus:light:border-typebot-orange focus:shadow-glow focus:outline-none ${errors.telefone ? "border-red-500" : ""}`}
              />
              {errors.telefone && (
                <p className="text-red-500 text-sm mt-2">{errors.telefone}</p>
              )}
            </div>

            <div>
              <label className="dark:text-white light:text-black font-black mb-3 block">
                Preferência de contato
              </label>
              <div className="grid grid-cols-2 gap-4">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="whatsapp"
                    checked={formData.preferencias.whatsapp}
                    onChange={handleChange}
                    className="w-5 h-5 text-typebot-orange focus:ring-typebot-orange"
                  />
                  <span className="dark:text-white light:text-black">
                    📱 WhatsApp
                  </span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="ligacao"
                    checked={formData.preferencias.ligacao}
                    onChange={handleChange}
                    className="w-5 h-5 text-typebot-orange focus:ring-typebot-orange"
                  />
                  <span className="dark:text-white light:text-black">
                    📞 Ligação
                  </span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="video"
                    checked={formData.preferencias.video}
                    onChange={handleChange}
                    className="w-5 h-5 text-typebot-orange focus:ring-typebot-orange"
                  />
                  <span className="dark:text-white light:text-black">
                    📹 Vídeo chamada
                  </span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="email"
                    checked={formData.preferencias.email}
                    onChange={handleChange}
                    className="w-5 h-5 text-typebot-orange focus:ring-typebot-orange"
                  />
                  <span className="dark:text-white light:text-black">
                    📧 Email
                  </span>
                </label>
              </div>
            </div>

            <div>
              <textarea
                name="mensagem"
                value={formData.mensagem}
                onChange={handleChange}
                placeholder="Sua mensagem"
                rows={5}
                className={`w-full px-6 py-4 dark:bg-typebot-dark-surface/50 light:bg-typebot-light-surface/50 backdrop-blur-sm dark:border dark:border-typebot-dark-border/40 light:border light:border-typebot-light-border/40 rounded-2xl dark:text-white light:text-black dark:placeholder-typebot-dark-text-secondary light:placeholder-typebot-light-text-secondary transition-all duration-300 focus:dark:border-typebot-orange focus:light:border-typebot-orange focus:shadow-glow focus:outline-none resize-none ${errors.mensagem ? "border-red-500" : ""}`}
              />
              {errors.mensagem && (
                <p className="text-red-500 text-sm mt-2">{errors.mensagem}</p>
              )}
            </div>

            <motion.button
              type="submit"
              disabled={isSubmitting}
              className="w-full px-8 py-4 bg-gradient-to-r from-typebot-orange to-typebot-yellow text-black font-black text-lg rounded-2xl transition-all duration-300 hover:transform hover:-translate-y-2 hover:shadow-glow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
              whileHover={{ scale: isSubmitting ? 1 : 1.05 }}
              whileTap={{ scale: isSubmitting ? 1 : 0.95 }}
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 dark:border-2 light:border-2 dark:border-black light:border-black dark:border-t-transparent light:border-t-transparent rounded-full animate-spin"></div>
                  ENVIANDO...
                </>
              ) : (
                <>
                  ENVIAR MENSAGEM
                  <span>🚀</span>
                </>
              )}
            </motion.button>
          </motion.form>
        </motion.div>

        <AnimatePresence>
          {showSuccess && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed top-8 right-8 bg-gradient-to-r from-typebot-green to-typebot-cyan text-white px-8 py-4 rounded-2xl shadow-glow-lg z-50"
            >
              <p className="font-black flex items-center gap-3">
                <span>✅</span>
                Mensagem enviada com sucesso! Respondo em breve.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
