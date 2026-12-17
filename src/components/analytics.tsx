import Script from "next/script";

const gaId = process.env.NEXT_PUBLIC_GA_ID;

/**
 * Google Analytics 4. Loads only when NEXT_PUBLIC_GA_ID (e.g. G-XXXXXXX) is set at build time.
 * IP anonymisation is on, and ad personalisation signals are off.
 */
export function Analytics() {
  if (!gaId || !/^G-[A-Z0-9]+$/.test(gaId)) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('js',new Date());
gtag('config','${gaId}',{anonymize_ip:true,allow_google_signals:false,allow_ad_personalization_signals:false});`}
      </Script>
    </>
  );
}
