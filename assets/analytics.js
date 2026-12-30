// Only the public landing page sends events. No SDK, autocapture or persistent identifier.
(() => {
  const projectKey = document.querySelector('meta[name="amplitude-project"]')?.content;
  const homepage = document.querySelector('link[rel="canonical"]')?.href;
  if (
    !projectKey ||
    !homepage ||
    location.origin + location.pathname.replace(/index\.html$/, "") !== homepage ||
    ["#the-beta", "#what-to-try", "#known-gaps", "#feedback-and-support"].includes(location.hash) ||
    navigator.globalPrivacyControl ||
    navigator.doNotTrack === "1" ||
    !window.crypto?.randomUUID
  )
    return;

  function source() {
    // Only recognized labels may leave the page, never the query or referring URL.
    const campaign = new URLSearchParams(location.search).get("utm_source")?.toLowerCase();
    if (["obsidian", "github", "reddit", "crosspoint", "newsletter", "readwise"].includes(campaign)) {
      return campaign;
    }
    if (!document.referrer) return "direct";

    let host;
    try {
      host = new URL(document.referrer).hostname;
    } catch {
      return "other";
    }
    for (const domain of ["obsidian.md", "github.com", "reddit.com", "readwise.io"]) {
      if (host === domain || host.endsWith("." + domain)) return domain.split(".")[0];
    }
    if (["google.com", "www.google.com", "www.bing.com", "duckduckgo.com"].includes(host)) {
      return "search";
    }
    return host === location.hostname ? "internal" : "other";
  }

  function start() {
    const pageId = crypto.randomUUID();
    const locale = new Intl.Locale(navigator.language);
    const context = {
      environment: "website",
      source: source(),
      screen: innerWidth <= 760 ? "small" : "large",
      language: locale.language,
      localeRegion: locale.region || "unknown",
    };

    function send(eventType, placement) {
      const event = {
        event_type: eventType,
        platform: "Web",
        device_id: pageId,
        insert_id: crypto.randomUUID(),
        time: Date.now(),
        event_properties: { ...context, placement },
      };

      // Keep the request alive when leaving for TestFlight. Never wait on it for navigation.
      fetch("https://api.eu.amplitude.com/2/httpapi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ api_key: projectKey, events: [event] }),
        credentials: "omit",
        referrerPolicy: "no-referrer",
        redirect: "error",
        keepalive: true,
      }).catch(() => {});
    }

    send("web.page.viewed");
    for (const link of document.querySelectorAll("a[data-beta]")) {
      link.addEventListener("click", () => send("web.testflight.clicked", link.dataset.beta));
    }
  }

  if (document.prerendering) {
    document.addEventListener("prerenderingchange", start, { once: true });
  } else {
    start();
  }
})();
