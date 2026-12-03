import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, envField, fontProviders } from "astro/config";

export default defineConfig({
  site: "https://skills.ronykax.com",
  env: {
    schema: {
      POSTHOG_KEY: envField.string({ context: "client", access: "public" }),
    },
  },
  prefetch: true,
  trailingSlash: "never",
  build: {
    format: "file",
  },
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [react()],
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Geist",
      cssVariable: "--font-geist",
      weights: ["100 900"],
      subsets: ["latin"],
    },
    {
      provider: fontProviders.google(),
      name: "Geist Mono",
      cssVariable: "--font-geist-mono",
      weights: ["100 900"],
      subsets: ["latin"],
    },
    {
      provider: fontProviders.google(),
      name: "Archivo",
      cssVariable: "--font-archivo",
      weights: [900],
      styles: ["italic"],
      subsets: ["latin"],
    },
    {
      provider: fontProviders.local(),
      name: "Allo",
      cssVariable: "--font-allo",
      options: {
        variants: [
          {
            src: ["./src/assets/make-stickers/allo-variable.woff2"],
            weight: "400 700",
            style: "normal",
          },
        ],
      },
    },
  ],
});
