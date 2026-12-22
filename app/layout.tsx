import type { Metadata, Viewport } from "next";
import { SiteNav, TabBar, Hydrated } from "./AppNav";

export const metadata: Metadata = {
  metadataBase: new URL("https://freescripture.org"),
  title: {
    default: "Free Scripture: the Bible, one scene at a time",
    template: "%s | Free Scripture",
  },
  description:
    "Bible stories explained in plain words, with the verse beside every paragraph. Plus the full Bible in four free translations.",
  icons: {
    icon: "/static/favicon.svg",
    apple: "/static/favicon.svg",
  },
  openGraph: {
    siteName: "Free Scripture",
    type: "website",
  },
  /* Share images come from the opengraph-image.tsx files next to each page
     (made with lib/og/card.tsx). X uses the same image when it has no image of its own. */
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#F0EFEA",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const PREFS_BOOTSTRAP = `(function () {
  document.documentElement.classList.add('js-on');
  try {
    var raw = localStorage.getItem('fs-prefs');
    if (!raw) return;
    var p = JSON.parse(raw);
    var defaults = {size:'default', leading:'default', layout:'verses', font:'default', focus:'off', theme:'system', reading:'scroll', turn:'paper', words:'on'};
    var root = document.documentElement;
    Object.keys(defaults).forEach(function (k) {
      if (p[k] && p[k] !== defaults[k]) root.setAttribute('data-fs-' + k, p[k]);
    });
  } catch (e) {}
})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&family=Literata:opsz,wght@7..72,400;7..72,700&family=Lexend:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="/static/css/site.css?v=64" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#F0EFEA" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#16182C" media="(prefers-color-scheme: dark)" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Free Scripture" />
        <link rel="apple-touch-icon" href="/static/icons/apple-touch-icon.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  "@id": "https://freescripture.org/#website",
                  url: "https://freescripture.org/",
                  name: "Free Scripture",
                  alternateName: ["FreeScripture", "freescripture.org"],
                  description:
                    "Bible stories explained in plain words, one scene at a time, with the verse beside every paragraph. Plus the full Bible in four free translations: Berean Standard Bible, World English Bible, King James Version with Apocrypha, and Bible in Basic English.",
                  publisher: { "@id": "https://freescripture.org/#org" },
                  potentialAction: {
                    "@type": "SearchAction",
                    target: {
                      "@type": "EntryPoint",
                      urlTemplate:
                        "https://freescripture.org/search/?q={search_term_string}",
                    },
                    "query-input": "required name=search_term_string",
                  },
                  inLanguage: "en",
                },
                {
                  "@type": "Organization",
                  "@id": "https://freescripture.org/#org",
                  name: "Free Scripture",
                  url: "https://freescripture.org/",
                  description:
                    "Free Scripture explains Bible stories in plain words for adults new to the Bible, with the full Bible in four public-domain translations. Made by Hope for Americans, a nonprofit in Flagstaff, Arizona.",
                  logo: "https://freescripture.org/static/icons/icon-512.png",
                  parentOrganization: {
                    "@type": "Organization",
                    name: "Hope for Americans",
                    url: "https://hopeforamericans.net",
                  },
                },
              ],
            }),
          }}
        />
        <script dangerouslySetInnerHTML={{ __html: PREFS_BOOTSTRAP }} />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>

        <header className="site-header">
          <div className="site-header__inner">
            <a className="site-mark" href="/">
              <span className="site-mark__fs" aria-hidden="true">
                <svg width="26" height="26" viewBox="11.7 11.1 587.1 587.1" aria-hidden="true"><path fill="currentColor" fillRule="evenodd" d="M241.5,238.4 L238.0,239.3 L234.7,243.0 L233.3,247.5 L232.5,255.0 L232.5,397.0 L233.5,401.0 L235.0,402.5 L237.0,403.1 L241.5,402.2 L293.0,384.1 L296.0,381.9 L297.0,378.5 L297.0,271.0 L296.5,268.5 L293.5,265.4 L248.5,240.9Z M583.3,146.5 L579.5,143.3 L563.5,138.9 L549.5,132.0 L535.0,122.0 L514.0,104.9 L500.5,97.5 L490.5,93.8 L482.0,91.7 L471.5,89.8 L455.5,88.5 L434.5,89.8 L414.0,93.5 L393.5,99.8 L377.0,106.6 L356.0,117.5 L340.0,127.8 L324.5,139.8 L307.5,155.2 L304.5,156.9 L301.5,155.8 L282.0,138.3 L268.5,127.9 L251.5,117.0 L235.0,108.4 L218.0,101.1 L199.0,95.0 L181.5,91.3 L160.5,89.0 L148.0,89.0 L130.0,91.3 L119.5,93.8 L108.0,98.0 L98.0,103.0 L92.0,106.8 L72.5,122.5 L57.5,132.5 L43.0,139.4 L27.0,143.8 L24.0,147.0 L23.0,151.5 L23.0,494.0 L24.1,498.5 L26.0,500.7 L29.0,502.1 L32.5,502.1 L36.5,501.1 L48.0,496.3 L67.0,486.4 L86.5,478.1 L107.0,472.0 L121.0,469.8 L143.5,469.5 L161.0,471.7 L181.5,476.0 L203.4,482.1 L205.0,480.5 L207.6,471.5 L212.7,464.0 L222.5,455.3 L233.0,449.3 L248.5,442.8 L263.0,438.4 L308.5,428.0 L324.5,423.6 L334.0,419.8 L338.8,416.4 L340.7,413.0 L340.5,410.0 L338.8,407.1 L335.5,404.5 L321.5,398.8 L300.5,393.3 L285.5,396.9 L222.5,415.0 L219.1,414.8 L217.5,412.0 L217.5,255.0 L220.5,239.5 L224.0,232.5 L235.8,215.5 L245.5,205.8 L257.0,197.6 L268.0,192.2 L282.5,187.5 L294.5,185.5 L307.0,185.0 L323.5,187.1 L334.5,190.3 L345.5,195.4 L354.5,200.9 L361.5,206.5 L372.5,218.5 L379.6,230.0 L383.9,239.5 L387.0,249.5 L389.0,262.0 L389.2,403.0 L390.3,405.8 L397.3,414.0 L398.8,417.5 L399.5,422.0 L398.9,426.0 L396.5,431.0 L393.0,435.5 L389.0,439.0 L379.5,445.1 L354.5,456.8 L338.0,465.7 L327.0,473.8 L321.8,479.0 L315.6,488.0 L312.0,497.5 L311.0,505.0 L311.3,511.0 L312.4,515.5 L314.2,518.4 L318.0,520.7 L322.5,520.3 L383.0,493.5 L418.5,480.8 L445.0,474.2 L469.5,471.0 L483.0,471.0 L492.5,471.8 L503.0,473.5 L514.0,476.4 L535.5,484.9 L563.0,499.4 L572.0,503.4 L579.5,505.2 L583.5,504.2 L585.9,502.0 L587.0,499.0 L587.5,489.0 L586.5,439.5 L584.5,151.0Z"/><path fill="#FBC05C" fillRule="evenodd" d="M251.5,200.8 L245.0,205.8 L235.8,215.0 L230.5,222.0 L229.4,224.5 L229.7,225.8 L231.0,226.1 L237.5,225.0 L244.0,225.5 L250.5,227.5 L259.0,231.4 L299.0,255.8 L305.1,261.5 L307.7,266.5 L309.0,273.0 L309.0,380.0 L309.7,382.7 L312.0,384.1 L328.5,386.7 L354.5,392.0 L374.0,398.1 L386.0,403.8 L388.1,403.7 L389.1,402.5 L389.5,399.5 L389.0,387.0 L389.5,357.0 L389.0,349.5 L389.0,261.5 L387.8,253.0 L385.3,243.0 L380.6,231.5 L374.3,220.5 L369.3,214.0 L362.0,206.5 L350.0,197.6 L335.0,190.3 L326.0,187.5 L316.5,185.8 L299.0,185.0 L283.5,187.1 L265.5,193.0Z"/></svg>
              </span>
              <span className="site-mark__text">Free Scripture</span>
            </a>
            <SiteNav />
            <div className="header-actions">
            <a className="icon-btn" href="/search/" aria-label="Search" title="Search (/)">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            </a>
            <button className="icon-btn icon-btn--display" type="button" data-prefs-open aria-label="Display settings: text size, word help, and colors" title="Display (D)">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M4 7h11M4 12h16M4 17h7" /><circle cx="18" cy="7" r="2" /><circle cx="13" cy="17" r="2" /></svg>
              <span className="icon-btn__label">Display</span>
            </button>
            <button
              className="theme-toggle"
              type="button"
              data-theme-toggle
              aria-label="Switch between light and dark mode"
            >
              {/* Sun: visible when dark mode is active — click to go light */}
              <svg className="theme-toggle__sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
              {/* Moon: visible when light mode is active — click to go dark */}
              <svg className="theme-toggle__moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            </button>
            <button
              className="shortcuts-btn"
              type="button"
              data-shortcuts-open
              aria-label="Keyboard shortcuts"
              title="Keyboard shortcuts (?)"
            >
              ?
            </button>
            </div>
          </div>
        </header>

        <main id="main">{children}</main>

        <TabBar />
        <Hydrated />

        <footer className="site-footer">
          <nav className="site-footer__links" aria-label="More">
            <a href="/about/">About</a>
            <a href="/stories/">Stories</a>
            <a href="/timeline/">Bible timeline</a>
            <a href="/parables/">Parables</a>
            <a href="/read/">Verses for how you feel</a>
            <a href="/search/">Search</a>
          </nav>
          <p className="hfa-madein">Made with <span className="hfa-heart" aria-hidden="true">&hearts;</span> in Flagstaff</p>
          <div className="hfa-rule"></div>
          <div className="hfa-mark">
            <a
              href="https://davidzatara.com/"
              rel="noopener"
              aria-label="Built by David Zatara"
              title="David Zatara"
              style={{ color: "inherit", textDecoration: "none", whiteSpace: "nowrap" }}
            >
              Built by{" "}
              <span
                aria-hidden="true"
                style={{
                  display: "inline-block",
                  width: "8.1em",
                  height: "1.4em",
                  margin: "-.3em 0 -.35em .15em",
                  verticalAlign: "middle",
                  background: "currentColor",
                  forcedColorAdjust: "none",
                  WebkitMask: "url(/static/david-zatara-signature.svg) center/contain no-repeat",
                  mask: "url(/static/david-zatara-signature.svg) center/contain no-repeat",
                }}
              />
            </a>
          </div>
          <div className="hfa-mark">Scripture for <a href="https://www.digitallutheranchurch.com">Digital Lutheran Church</a></div>
          <div className="hfa-vision">Free to read. Open it and start.</div>
        </footer>

        {/* Keyboard shortcuts overlay — closed by default, opened by
            the ? button, the ? key, or Escape while open. */}
        <div className="shortcuts-modal" id="shortcuts-help" role="dialog" aria-modal="true" aria-labelledby="shortcuts-title" hidden>
          <div className="shortcuts-modal__card">
            <div className="shortcuts-modal__head">
              <h2 id="shortcuts-title">Keyboard shortcuts</h2>
              <button type="button" data-shortcuts-close aria-label="Close shortcuts">Close</button>
            </div>
            <dl className="shortcuts-list">
              <div><dt>&larr; &rarr;</dt><dd>Previous / next chapter</dd></div>
              <div><dt>/</dt><dd>Search</dd></div>
              <div><dt>D</dt><dd>Display settings</dd></div>
              <div><dt>T</dt><dd>Switch between light and Night</dd></div>
              <div><dt>G</dt><dd>Toggle focus mode</dd></div>
              <div><dt>Esc</dt><dd>Close this, or any open panel</dd></div>
              <div><dt>?</dt><dd>Show this list</dd></div>
            </dl>
          </div>
        </div>

        {/* First-visit tip: teaches chapter swipe/arrow navigation once. */}
        <div className="nav-tip" id="nav-tip" hidden>
          <span>Swipe, or use <span className="keep">&larr; &rarr;</span>, to move between chapters.</span>
          <button type="button" data-tip-close aria-label="Dismiss">&times;</button>
        </div>

        <script src="/static/js/shortcuts.js?v=2" defer></script>

        <script src="/static/js/reading-prefs.js?v=13" defer></script>
        <script dangerouslySetInnerHTML={{ __html: `
(function(){
  /* --- Service worker registration --- */
  if('serviceWorker' in navigator){
    window.addEventListener('load',function(){
      navigator.serviceWorker.register('/sw.js').catch(function(){});
    });
  }
})();
        `}} />
      </body>
    </html>
  );
}
