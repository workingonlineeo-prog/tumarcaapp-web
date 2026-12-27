import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base './' => rutas relativas: funciona en
// https://workingonlineeo-prog.github.io/tumarcaapp-web/ y en https://tumarcaapp.com/
export default defineConfig({
  base: "./",
  plugins: [react()],
});
