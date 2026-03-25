import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Dionata - Marketing de Performance & Growth",
  description:
    "Gestor de Tráfego, Performance Marketing & Growth. Transformo investimentos em campanhas escaláveis e páginas que convertem.",
  keywords: [
    "Gestor de Tráfego",
    "Performance Marketing",
    "Landing Pages de Conversão",
    "Google Ads",
    "Meta Ads",
    "CRO",
  ],
  authors: [{ name: "Dionata" }],
  openGraph: {
    title: "Dionata - Marketing de Performance & Growth",
    description:
      "Transformo investimentos em campanhas escaláveis e páginas que convertem",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <head>
        {/* Meta Pixel */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', 'SEU_PIXEL_ID_AQUI');
            fbq('track', 'PageView');
          `,
          }}
        />
        <noscript
          dangerouslySetInnerHTML={{
            __html: `
            <img height="1" width="1" style="display:none" 
            src="https://www.facebook.com/tr?id=SEU_PIXEL_ID_AQUI&ev=PageView&noscript=1" />
          `,
          }}
        />

        {/* Google Analytics */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
        ></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'GA_MEASUREMENT_ID');
          `,
          }}
        />

        {/* Hotjar */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
            (function(h,o,t,j,a,r){
              h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
              h._hjSettings={hjid:SEU_HOTJAR_ID,hjsv:6};
              a=o.getElementsByTagName('head')[0];
              r=o.createElement('script');r.async=1;
              r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
              a.appendChild(r);
            })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
          `,
          }}
        />

        {/* Microsoft Clarity */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              c[l].classList.add('clarity-loaded');
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "SEU_CLARITY_ID");
          `,
          }}
        />
      </head>
      <body className={inter.className}>
        {children}

        {/* Scripts no final do body se necessário */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
            // Eventos personalizados Google Analytics
            function trackEvent(action, category = 'engagement', label = '') {
              if (typeof gtag !== 'undefined') {
                gtag('event', action, {
                  event_category: category,
                  event_label: label
                });
              }
            }
            
            // Eventos Meta Pixel
            function trackMetaPixel(event, data = {}) {
              if (typeof fbq !== 'undefined') {
                fbq('track', event, data);
              }
            }
          `,
          }}
        />
      </body>
    </html>
  );
}
