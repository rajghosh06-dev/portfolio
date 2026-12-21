import { Head, Html, Main, NextScript } from "next/document";

const themeInitScript = `(function(){try{var stored=localStorage.getItem("theme");var prefersDark=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches;var theme=(stored==="light"||stored==="dark")?stored:(prefersDark?"dark":"light");var meta=document.querySelector('meta[name="color-scheme"]');if(meta){meta.setAttribute("content",stored==="light"||stored==="dark"?stored:"light dark");}var tc=document.querySelector('meta[name="theme-color"]');if(tc){tc.setAttribute("content",theme==="dark"?"#141715":"#F7F5F0");}if(theme==="dark"){document.documentElement.classList.add("dark");}else{document.documentElement.classList.remove("dark");}}catch(e){}})();`;

export default function Document() {
  return (
    <Html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <Head>
        <meta name="color-scheme" content="light dark" />
        <meta name="theme-color" content="#F7F5F0" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&display=swap"
          rel="stylesheet"
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
