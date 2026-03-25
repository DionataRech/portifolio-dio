# Portfólio Dionata - Next.js 14

Landing page moderna e inspirada no Typebot, construída com Next.js 14, TypeScript e Tailwind CSS para showcase dos serviços de Dionata como especialista em marketing de performance.

## 🚀 **Tecnologias Modernas**

### **Stack Principal**
- **Next.js 14** com App Router
- **TypeScript** para type safety
- **Tailwind CSS** com design system customizado
- **Framer Motion** para animações fluidas
- **React Icons** para ícones consistentes

### **Ferramentas de Desenvolvimento**
- **ESLint** para código limpo
- **PostCSS** para processamento CSS
- **Hot Reload** para desenvolvimento rápido

## 🎨 **Design System**

### **Cores Inspiradas no Typebot**
```css
--primary-blue: #3B82F6
--primary-purple: #8B5CF6  
--primary-cyan: #22D3EE
```

### **Gradientes Customizados**
- `gradient-primary`: Azul → Roxo
- `gradient-secondary`: Roxo → Ciano  
- `gradient-tertiary`: Ciano → Azul

### **Tipografia**
- **Inter** como font principal
- Hierarquia clara com pesos variados
- Otimizada para legibilidade

## ⚡ **Componentes React**

### **Estrutura Modular**
```
src/components/
├── Navbar.tsx          # Navegação responsiva
├── Hero.tsx           # Seção principal com animações
├── Sobre.tsx          # Skills e apresentação
├── Servicos.tsx       # Cards de serviços
├── Projetos.tsx       # Portfólio com hover effects
├── Depoimentos.tsx    # Carrossel automático
├── Contato.tsx        # Formulário tipo chat
└── Footer.tsx         # Rodapé com redes sociais
```

### **Animações com Framer Motion**
- **Scroll animations** com Intersection Observer
- **Hover states** em cards e botões
- **Carrossel fluido** de depoimentos
- **Floating elements** na Hero section
- **Counter animations** para métricas

## 🛠️ **Instalação e Setup**

### **Pré-requisitos**
- Node.js 18+ 
- npm ou yarn

### **Instalação**
```bash
# Instalar dependências
npm install

# Iniciar development server
npm run dev

# Build para produção
npm run build

# Start production server
npm start
```

### **Variáveis de Ambiente**
Criar arquivo `.env.local`:
```env
NEXT_PUBLIC_EMAIL=contato@dionata.com
NEXT_PUBLIC_PHONE=+5511999999999
```

## 📱 **Features Implementadas**

### **✨ Animações e Interações**
- Scroll animations suaves
- Cards com hover effects 3D
- Contador animado de métricas
- Floating elements com parallax
- Microinterações em botões

### **🎯 Seções Principais**

#### **Hero Section**
- Avatar com efeito glow
- Headline com gradientes animados
- Métricas com contador
- CTAs com hover effects
- Elementos flutuantes animados

#### **Sobre Mim**
- Grid de habilidades interativo
- Cards com hover elevation
- Animações staggered

#### **Serviços**
- 4 cards com ícones gradient
- Listas de features animadas
- Hover effects elevados

#### **Projetos**
- Cards com image overlay
- Métricas reveladas no hover
- Tags de tecnologias
- Smooth transitions

#### **Depoimentos**
- Carrossel automático (5s)
- Controles manuais
- Pause no hover
- Smooth transitions

#### **Contato**
- Formulário com validação
- Visual estilo chat
- Notificações de sucesso
- Estados de loading

### **🔧 Funcionalidades Técnicas**

#### **Formulário Inteligente**
- Validação em tempo real
- Feedback visual de erros
- Loading states
- Notificações animadas
- Reset automático

#### **Navegação**
- Menu responsivo
- Scroll suave entre seções
- Active state indicators
- Mobile hamburger menu

#### **Performance**
- Component lazy loading
- Optimized animations
- Efficient re-renders
- Minimal bundle size

## 📐 **Design Responsivo**

### **Breakpoints**
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: > 1024px

### **Adaptações**
- Menu hambúrguer mobile
- Grid layouts flexíveis
- Text scaling apropriado
- Touch-friendly interactions

## 🎯 **SEO Otimizado**

### **Metadados**
```typescript
export const metadata: Metadata = {
  title: 'Dionata - Marketing de Performance & Growth',
  description: 'Gestor de Tráfego, Performance Marketing & Growth...',
  keywords: ['Gestor de Tráfego', 'Performance Marketing', ...],
  openGraph: {
    title: 'Dionata - Marketing de Performance & Growth',
    description: 'Transformo investimentos em campanhas escaláveis...',
    type: 'website',
    locale: 'pt_BR',
  },
}
```

### **Semântica HTML5**
- Estrutura acessível
- Heading hierarchy correta
- Alt tags descritivas
- ARIA labels onde necessário

## 🚀 **Deploy**

### **Vercel (Recomendado)**
```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### **Netlify**
```bash
# Build
npm run build

# Deploy pasta .next
```

### **Outras Plataformas**
- AWS Amplify
- Cloudflare Pages
- Railway
- Digital Ocean App Platform

## 🎨 **Customização**

### **Cores e Tema**
Editar `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: {
        blue: '#3B82F6',
        purple: '#8B5CF6',
        cyan: '#22D3EE',
      }
    }
  }
}
```

### **Adicionar Novo Projeto**
1. Editar `src/components/Projetos.tsx`
2. Adicionar objeto ao array `projects`
3. Atualizar imagem e métricas

### **Personalizar Serviços**
1. Editar `src/components/Servicos.tsx`
2. Modificar array `services`
3. Ajustar ícones e descrições

## 🔧 **Manutenção**

### **Atualizar Conteúdo**
- Textos: Editar componentes diretamente
- Imagens: Substituir URLs no código
- Contatos: Atualizar metadados e footer

### **Performance**
- Monitorar com Lighthouse
- Otimizar imagens (WebP)
- Revisar bundle size
- Testar Core Web Vitals

### **SEO**
- Monitorar Google Search Console
- Analisar métricas no Analytics
- Testar rich snippets
- Otimizar Core Web Vitals

## 📊 **Analytics e Monitoramento**

### **Google Analytics 4**
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### **Meta Pixel**
```html
<script>
  !function(f,b,e,v,n,t,s)
  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
  n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];
  s.parentNode.insertBefore(t,s)}(window, document,'script',
  'https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', 'YOUR_PIXEL_ID');
  fbq('track', 'PageView');
</script>
```

## 🎯 **Próximos Passos**

### **Enhancements**
- [ ] Blog com MDX
- [ ] Sistema de agendamento
- [ ] Dashboard de analytics
- [ ] Testes A/B integrados
- [ ] Multi-language support

### **Integrações**
- [ ] WhatsApp Business API
- [ ] Calendly para agendamentos
- [ ] Stripe para pagamentos
- [ ] HubSpot para CRM

---

**Desenvolvido com Next.js 14, TypeScript e Tailwind CSS**  
**Performance otimizada • Design moderno • Código limpo**
