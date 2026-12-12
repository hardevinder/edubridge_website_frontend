import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en-IN">
      <Head>
        {/* Without JavaScript, show content that animations would otherwise fade in. */}
        <noscript>
          <style>{'[style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important;transform:none!important}'}</style>
        </noscript>
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
