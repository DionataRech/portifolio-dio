"use client";

import Hero from "@/components/Hero";
import Sobre from "@/components/Sobre";
import Servicos from "@/components/Servicos";
import Projetos from "@/components/Projetos";
import Depoimentos from "@/components/Depoimentos";
import Contato from "@/components/Contato";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  return (
    <main className="flex flex-col">
      <ThemeToggle />
      <Hero />
      <Sobre />
      <Servicos />
      <Projetos />
      <Depoimentos />
      <Contato />
      <Footer />
    </main>
  );
}
