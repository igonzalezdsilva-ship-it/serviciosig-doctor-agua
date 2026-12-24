import Script from "next/script";

const TRACKING_ID = process.env.NEXT_PUBLIC_GA4_ID?.trim() || "";
const IS_GA4 =
  /^G-[A-Z0-9]+$/i.test(TRACKING_ID) &&
  TRACKING_ID.toUpperCase() !== "G-XXXXXXXXXX";
const IS_GTM = /^GTM-[A-Z0-9]+$/i.test(TRACKING_ID);

export function GoogleAnalytics() {
  if (!IS_GA4 && !IS_GTM) {
    return null;
  }

  if (IS_GTM) {
    return (
      <>
        <Script
          src={`https://www.googletagmanager.com/gtm.js?id=${TRACKING_ID}`}
          strategy="afterInteractive"
        />
        <Script id="gtm-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
          `}
        </Script>
      </>
    );
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${TRACKING_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${TRACKING_ID}', {
            anonymize_ip: true,
            send_page_view: true
          });
        `}
      </Script>
    </>
  );
}
