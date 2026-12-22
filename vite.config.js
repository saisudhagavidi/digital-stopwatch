import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  base: "/digital-stopwatch/",
  devtools: {
    apply: "serve",
  },
  plugins: [react()],
});
