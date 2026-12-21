import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta name="description" content="LOOMYRAH is an independent platform exploring uncomfortable truths, breaking stigmas, challenging systemic injustice, amplifying overlooked voices and promoting compassion, justice, accessibility and accountability." />
        <style jsx global>{`
          @media (max-width: 767px) {
            .desktop-nav { display: none !important; }
            .desktop-social { display: none !important; }
            .mobile-toggle { display: flex !important; }
          }
          @media (min-width: 768px) {
            .mobile-toggle { display: none !important; }
          }
        `}</style>
        <style jsx>{`
          :root {
            --bg-color: #050505;
            --text-color: #F3F0F8;
            --accent-color: #56328A;
            --accent-color-2: #42C8C1;
            --accent-color-3: #B99AEF;
            --accent-color-4: #D9B66F;
            --surface-color: rgba(255, 255, 255, 0.05);
            --border-color: rgba(66, 200, 193, 0.3);
            --focus-color: #42C8C1;
          }

          [data-theme="light"] {
            --bg-color: #ffffff;
            --text-color: #050505;
            --accent-color: #56328A;
            --accent-color-2: #42C8C1;
            --accent-color-3: #B99AEF;
            --accent-color-4: #D9B66F;
            --surface-color: rgba(0, 0, 0, 0.05);
            --border-color: rgba(86, 50, 138, 0.3);
            --focus-color: #56328A;
          }

          [data-theme="high-contrast"] {
            --bg-color: #000000;
            --text-color: #F3F0F8;
            --accent-color: #D9B66F;
            --accent-color-2: #B99AEF;
            --accent-color-3: #42C8C1;
            --accent-color-4: #56328A;
            --surface-color: #000000;
            --border-color: #ffffff;
            --focus-color: #D9B66F;
          }

          html {
            background-color: var(--bg-color);
            color: var(--text-color);
            line-height: 1.6;
            font-family: 'system-ui', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
          }

          body {
            background-color: var(--bg-color);
            color: var(--text-color);
            margin: 0;
            padding: 0;
            font-family: 'system-ui', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
          }

          * {
            box-sizing: border-box;
          }

          a {
            color: var(--accent-color);
            text-decoration: none;
            border-bottom: 1px solid transparent;
            transition: border-color 0.2s;
          }

          a:hover {
            border-bottom-color: var(--accent-color);
          }

          .skip-link {
            position: absolute;
            top: -100px;
            left: 0;
            background: var(--accent-color);
            color: var(--bg-color);
            padding: 0.75rem 1.5rem;
            z-index: 10000;
            border-radius: 0 0 8px 8px;
            text-decoration: none;
            font-weight: bold;
            transition: top 0.3s;
          }

          .skip-link:focus {
            top: 0;
            outline: 3px solid var(--focus-color);
            outline-offset: 2px;
          }

          *:focus-visible {
            outline: 3px solid var(--focus-color);
            outline-offset: 2px;
          }

          button {
            cursor: pointer;
            font-family: inherit;
          }

          @media (prefers-reduced-motion: reduce) {
            * {
              animation-duration: 0.01ms !important;
              animation-iteration-count: 1 !important;
              transition-duration: 0.01ms !important;
              scroll-behavior: auto !important;
            }
          }
        `}</style>
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
