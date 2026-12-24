import Script from "next/script";

const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID?.trim() || "";
const IS_CONFIGURED =
  /^G-[A-Z0-9]+$/i.test(GA4_ID) && GA4_ID.toUpperCase() !== "G-XXXXXXXXXX";

export function GoogleAnalytics() {
  if (!IS_CONFIGURED) {
    return null;
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${GA4_ID}', {
            anonymize_ip: true,
            send_page_view: true
          });
        `}
      </Script>
    </>
  );
}
