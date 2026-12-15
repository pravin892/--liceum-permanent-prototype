
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/--liceum-permanent-prototype/",
  plugins: [react()],
  server: {
    host: true,
  },
});
