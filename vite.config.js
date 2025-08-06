import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "/",
  build: {
    assetsDir: "assets",
  },
  assetsInclude: [
    "**/*.jpg",
    "**/*.jpeg",
    "**/*.png",
    "**/*.svg",
    "**/*.JPG",
    "**/*.JPEG",
    "**/*.PNG",
    "**/*.SVG",
    "**/*.PDF",
    "**/*.aspx",
    "**/*.xlsx",
    "**/*.docx",
  ],
});
