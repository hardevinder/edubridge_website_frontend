import Head from 'next/head';
import Script from 'next/script';
import '../styles/globals.css';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Link from 'next/link';
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import RouteLoadingIndicator from '../components/RouteLoadingIndicator';
import StickyMobileCTA from '../components/StickyMobileCTA';
import { track } from '../utils/track';

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

// Records phone, email and WhatsApp clicks anywhere on the site.
function trackContactClick(e) {
  const a = e.target.closest?.('a[href]');
  if (!a) return;
  const href = a.getAttribute('href');
  if (href.startsWith('tel:')) track('phone_click', { link_url: href });
  else if (href.startsWith('mailto:')) track('email_click', { link_url: href });
  else if (/wa\.me|whatsapp\.com/.test(href)) track('whatsapp_click', { link_url: href });
}

export default function App({ Component, pageProps }) {
  const isProduction = process.env.NODE_ENV === 'production';
  const router = useRouter();
  const isAdminPage = router.pathname.startsWith('/admin');

  useEffect(() => {
    document.addEventListener('click', trackContactClick);
    return () => document.removeEventListener('click', trackContactClick);
  }, []);

  useEffect(() => {
    if (!GA_ID) return undefined;
    const onRoute = (url) => window.gtag?.('config', GA_ID, { page_path: url });
    router.events.on('routeChangeComplete', onRoute);
    return () => router.events.off('routeChangeComplete', onRoute);
  }, [router.events]);

  return (
    <>
      <RouteLoadingIndicator />
      <Head>
        <meta name="theme-color" content="#0f172a" />
        <link rel="icon" href="/favicon.ico?v=2" />
      </Head>

      <Component {...pageProps} />
      {!isAdminPage && <StickyMobileCTA />}

      {!isAdminPage && (
      <Link
        href="/cbse-analyzer"
        className="fixed bottom-5 left-4 z-40 hidden rounded-full border border-orange-200 bg-white/95 px-4 py-2 text-xs font-bold text-orange-700 shadow-lg backdrop-blur transition hover:bg-orange-50 sm:block"
      >
        CBSE Result Analyzer
      </Link>
      )}

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar
        closeOnClick
        pauseOnHover
      />

      {isProduction && GA_ID && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
          </Script>
        </>
      )}

      {/* EduBridge AI Website Chatbot (our own product), as already running in production.
          The widget key is public by design: it only identifies this website to the chat service. */}
      {isProduction && !isAdminPage && (
        <Script
          id="edubridge-live-chat"
          src="https://widget.edubridgeerp.in/widget.js"
          data-widget-key="eb_23dab0abd50ab8ba994b78fda0b8b4f97e7d3300428b17c3"
          strategy="lazyOnload"
        />
      )}
    </>
  );
}
