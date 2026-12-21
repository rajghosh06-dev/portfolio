import type { AppProps } from "next/app";
import Head from "next/head";
import { MotionConfig } from "framer-motion";
import "@/styles/tokens.css";
import "@/styles/globals.css";
import { ThemeProvider } from "@/utils/ThemeContext";
import { siteConfig, withBasePath } from "@/utils/siteConfig";

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <link rel="icon" type="image/svg+xml" href={withBasePath("/icons/favicon.svg")} />
        <link rel="shortcut icon" href={withBasePath("/icons/favicon.svg")} />
        <link rel="apple-touch-icon" sizes="180x180" href={withBasePath("/icons/apple-touch-icon.png")} />
        <style>{`:root { --site-base-path: "${siteConfig.basePath}"; }`}</style>
      </Head>
      <MotionConfig reducedMotion="user">
        <ThemeProvider>
          <Component {...pageProps} />
        </ThemeProvider>
      </MotionConfig>
    </>
  );
}
