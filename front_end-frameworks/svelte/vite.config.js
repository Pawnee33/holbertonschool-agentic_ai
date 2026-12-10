import { svelte } from "@sveltejs/vite-plugin-svelte";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: "serve",
  },
  plugins: [
    svelte(),
    tailwindcss(),
  ],
  server: {
    port: 3000,
    host: "0.0.0.0"
  },
  base: "./",
});
