import path from "path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";

const TAILWIND_CONFIG = path.resolve(__dirname, "tailwind.config.ts");

/**
 * O Vite não reprocessa o Tailwind quando apenas o tailwind.config.ts muda —
 * alterações de cor ou de fonte continuam servindo o CSS antigo até o servidor
 * ser reiniciado na mão. Este plugin observa o arquivo e reinicia sozinho.
 */
function restartOnTailwindConfigChange(): Plugin {
  return {
    name: "restart-on-tailwind-config-change",
    configureServer(server) {
      server.watcher.add(TAILWIND_CONFIG);
    },
    async handleHotUpdate({ file, server }) {
      if (path.resolve(file) === TAILWIND_CONFIG) {
        server.config.logger.info(
          "\n  tailwind.config.ts alterado — reiniciando o servidor...\n",
          { clear: true, timestamp: true },
        );
        await server.restart();
      }
    },
  };
}

export default defineConfig({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), restartOnTailwindConfigChange()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
