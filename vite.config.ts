import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: '/play/sortezy/', // served at bgameworld.com/play/sortezy/ (see worker.js)
  plugins: [react()],
});
