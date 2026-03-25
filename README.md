# Portfólio Dionata - Marketing de Performance & Growth

Uma landing page moderna e inspirada no Typebot, criada para showcase dos serviços de Dionata como especialista em marketing de performance, gestão de tráfego e growth marketing.

## 🚀 Funcionalidades

### Design Visual
- **Paleta de cores vibrantes**: Azul elétrico (#3B82F6), roxo vibrante (#8B5CF6), verde neon (#22D3EE)
- **Gradientes sutis** em seções principais
- **Tipografia Inter** com hierarquia clara
- **Estilo minimalista** com uso inteligente de espaço em branco

### Animações e Interações
- **Cards com sombras suaves** e bordas arredondadas
- **Transições animadas** (fade-in, slide-up) ao rolar a página
- **Microinterações**: botões com efeito glow em hover, ícones com leve movimento
- **Carrossel fluido** para depoimentos
- **Scroll suave** entre seções
- **Efeito parallax** em elementos flutuantes
- **Contador animado** para métricas

### Seções da Página

#### Hero Section
- Foto/avatar estilizado com efeito glow
- Headline com gradientes
- Métricas animadas (+50 campanhas, 320% ROI, +100 landing pages)
- CTAs principais com efeitos hover

#### Sobre Mim
- Descrição profissional concisa
- Grid de habilidades com ícones (Google Ads, Meta Ads, Analytics, CRO, Web Design, Funil de Vendas)
- Cards animados com efeito hover

#### Serviços
- 4 serviços principais em cards interativos
- Ícones com gradientes
- Listas de features para cada serviço
- Efeitos hover elevados

#### Projetos/Cases
- Cards com imagem e overlay de métricas
- Efeito hover revelando resultados (+250% Leads, -40% CPA)
- Tags de tecnologias utilizadas
- Animações suaves

#### Depoimentos
- Carrossel automático com controles
- Avatares e informações dos clientes
- Navegação por dots
- Pause automático no hover

#### Contato
- Formulário com visual de chat
- Validação em tempo real
- Animações de sucesso
- Informações de contato alternativas

#### Footer
- Links para redes sociais
- Ícones animados
- Design minimalista

## 🛠️ Tecnologias Utilizadas

- **HTML5 Semântico**: Estrutura acessível e otimizada para SEO
- **CSS3 Moderno**: 
  - CSS Grid e Flexbox para layouts responsivos
  - Variáveis CSS para tema consistente
  - Animações e transições suaves
  - Design mobile-first
- **JavaScript Vanilla**:
  - ES6+ features
  - Classes para organização do código
  - Intersection Observer para animações scroll
  - Formulário com validação
  - Carrossel de depoimentos

## 📱 Responsividade

- **Mobile-first approach**
- **Breakpoints inteligentes**:
  - Tablet: 768px
  - Mobile: 480px
- **Menu hambúrguer** para navegação mobile
- **Layouts adaptativos** para todas as seções
- **Touch-friendly** interações

## 🎯 SEO Otimizado

- **Meta tags** descritivas
- **Semântica HTML5** adequada
- **Palavras-chave**: "Gestor de Tráfego", "Performance Marketing", "Landing Pages de Conversão"
- **Estrutura de headings** correta
- **Alt text** em imagens
- **URLs amigáveis** com anchor links

## 🚀 Performance

- **CSS otimizado** com variáveis
- **JavaScript modular** e eficiente
- **Lazy loading** de imagens
- **Animações GPU-aceleradas**
- **Minimal dependencies** (apenas Font Awesome para ícones)

## 📁 Estrutura de Arquivos

```
portifolio-dio/
├── index.html          # Estrutura HTML principal
├── styles.css          # Estilos completos com animações
├── script.js           # Interações e funcionalidades
└── README.md          # Documentação do projeto
```

## 🎨 Customização

### Cores
As cores podem ser facilmente ajustadas através das variáveis CSS no `:root`:

```css
:root {
    --primary-blue: #3B82F6;
    --primary-purple: #8B5CF6;
    --primary-cyan: #22D3EE;
    /* ... outras variáveis */
}
```

### Conteúdo
- Substitua os placeholders de imagens por fotos reais
- Atualize as métricas e informações de contato
- Personalize os textos conforme necessário

### Animações
As animações podem ser ajustadas modificando as variáveis de transição:

```css
:root {
    --transition-fast: 150ms ease;
    --transition-normal: 300ms ease;
    --transition-slow: 500ms ease;
}
```

## 🌐 Deploy

O projeto está pronto para deploy em qualquer plataforma estática:

- **Netlify**
- **Vercel**
- **GitHub Pages**
- **Surge.sh**
- **Firebase Hosting**

Basta fazer upload dos arquivos para a plataforma escolhida.

## 🔄 Manutenção

### Para adicionar novos projetos:
1. Duplicar um `.projeto-card` existente
2. Atualizar imagem, título, descrição e tags
3. Ajustar métricas no overlay

### Para adicionar novos depoimentos:
1. Duplicar um `.depoimento-card` existente
2. Atualizar texto, autor e empresa
3. Adicionar avatar correspondente

### Para personalizar serviços:
1. Editar `.servico-card` existentes
2. Modificar ícones, títulos e descrições
3. Ajustar lista de features

## 📊 Analytics

Para adicionar analytics:

1. **Google Analytics**: Adicionar script antes do `</body>`
2. **Meta Pixel**: Adicionar no `<head>`
3. **Hotjar/Clarity**: Adicionar scripts de rastreamento

## 🤝 Contribuição

Este projeto foi desenvolvido como portfólio profissional. Para sugestões ou melhorias:

1. Face fork do projeto
2. Crie uma branch para sua feature
3. Abra um pull request

## 📄 Licença

MIT License - Livre para uso pessoal e comercial.

---

**Desenvolvido com ❤️ para Dionata - Marketing de Performance & Growth**
