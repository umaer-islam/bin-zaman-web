import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": "/src",
    },
  },
  publicDir: isSsrBuild ? false : "public",
  build: {
    outDir: isSsrBuild ? "dist-placeholder/server" : "dist-placeholder",
    emptyOutDir: true,
    sourcemap: false,
    rollupOptions: isSsrBuild
      ? undefined
      : {
          input: "placeholder.html",
          output: {
            manualChunks: {
              vendor: ["react", "react-dom"],
            },
          },
        },
  },
}));
