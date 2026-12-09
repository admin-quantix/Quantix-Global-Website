import Script from "next/script";

export const GTM_ID = "GTM-NVTSNBNR";

// Standard Google Tag Manager bootstrap. The `gtm.start` event is what fires the container's
// page-view ("All Pages" / Initialization) triggers; gtag() is defined so tags can also be pushed
// the gtag way. Client-side route changes don't reload the page, so in GTM use a
// "History Change" trigger to count those as page views.
const GTM_INIT = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());dataLayer.push({"gtm.start":new Date().getTime(),event:"gtm.js"});`;

export function GoogleTagManager() {
  return (
    <>
      <Script id="gtm-init" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: GTM_INIT }} />
      <Script
        id="gtm-loader"
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
      />
    </>
  );
}

export function GoogleTagManagerNoScript() {
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}
