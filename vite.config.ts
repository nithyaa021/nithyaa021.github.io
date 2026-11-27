import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// `base: "./"` keeps the build portable: it works at a domain root,
// on Vercel, and under a GitHub Pages project path.
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
});
