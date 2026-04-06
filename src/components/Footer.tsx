"use client";

import { motion } from "framer-motion";

export default function Footer() {
  const socialLinks = [
    {
      icon: "/icons/linkedin.svg",
      href: "https://www.linkedin.com/in/dionata-rech-93328214b/",
      label: "LinkedIn",
    },
    {
      icon: "/icons/instagram.svg",
      href: "https://www.instagram.com/dionata.rech/",
      label: "Instagram",
    },
    {
      icon: "/icons/whatsapp.svg",
      href: "https://wa.me/5551981119685",
      label: "WhatsApp",
    },
    {
      icon: "/icons/github.svg",
      href: "https://github.com/DionataRech",
      label: "GitHub",
    },
    {
      icon: "/icons/facebook.svg",
      href: "https://www.facebook.com/dionata.rech?locale=pt_BR",
      label: "Facebook",
    },
    {
      icon: "/icons/tiktok.svg",
      href: "https://www.tiktok.com/@dionata.rech",
      label: "TikTok",
    },
    {
      icon: "/icons/gmail.svg",
      href: "mailto:dionata.rech@gmail.com",
      label: "Email",
    },
  ];

  return (
    <footer className="dark:bg-typebot-dark-bg light:bg-typebot-light-bg border-t dark:border-typebot-dark-border/20 light:border-typebot-light-border/20 dark:text-white light:text-black py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
          <motion.div
            className="text-center md:text-left"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-black bg-gradient-to-r from-typebot-orange to-typebot-yellow bg-clip-text text-transparent mb-2">
              Dionata
            </h3>
            <p className="dark:text-typebot-dark-text-secondary light:text-typebot-light-text-secondary">
              Transformando ideias em resultados extraordinarios
            </p>
          </motion.div>

          <motion.div
            className="flex flex-col gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="flex gap-4 justify-center md:justify-end">
              {socialLinks.slice(0, 3).map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-12 h-12 flex items-center justify-center transition-all duration-300 hover:shadow-glow-lg"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <img
                    src={social.icon}
                    alt={social.label}
                    className="w-10 h-10"
                  />
                </motion.a>
              ))}
            </div>
            <div className="flex gap-4 justify-center md:justify-end">
              {socialLinks.slice(3).map((social, index) => (
                <motion.a
                  key={index + 3}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-12 h-12 flex items-center justify-center transition-all duration-300 hover:shadow-glow-lg"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <img
                    src={social.icon}
                    alt={social.label}
                    className="w-10 h-10"
                  />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          className="border-t dark:border-typebot-dark-border/20 light:border-typebot-light-border/20 dark:bg-typebot-dark-bg light:bg-typebot-light-bg pt-8 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <p className="dark:text-typebot-dark-text-secondary light:text-typebot-light-text-secondary text-sm">
            &copy; 2024 Dionata. Todos os direitos reservados.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
