// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["favicon.svg", "robots.txt", "apple-touch-icon.png"],
      manifest: true,
    }),
  ],
  optimizeDeps: {
    // Pre-bundle these non-ESM Leaflet packages
    include: ["leaflet", "leaflet-routing-machine", "leaflet-control-geocoder"]
  }
});
