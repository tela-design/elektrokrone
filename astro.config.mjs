import { defineConfig, envField } from "astro/config";
import vercel from "@astrojs/vercel";

export default defineConfig({
  site: "https://elektro-krone.de",
  trailingSlash: "never",
  // seiten werden beim build erzeugt. start- und kontaktseite (prerender = false) und das formular laufen als vercel functions
  adapter: vercel(),
  devToolbar: { enabled: false },
  env: {
    schema: {
      INQUIRY_WEBHOOK_URL: envField.string({ context: "server", access: "secret", optional: true }),
      PUBLIC_GSC_VERIFICATION: envField.string({ context: "client", access: "public", optional: true }),
    },
  },
  security: {
    // hinter einem reverse proxy (https) muss die domain bekannt sein, sonst wird das formular abgelehnt
    allowedDomains: [
      { hostname: "elektro-krone.de", protocol: "https" },
      { hostname: "www.elektro-krone.de", protocol: "https" },
    ],
  },
});
