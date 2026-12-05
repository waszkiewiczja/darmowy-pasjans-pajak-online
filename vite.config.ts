import { defineConfig, type Plugin, type ViteDevServer } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

const redirectGamePath = ({
  middlewares,
}: Pick<ViteDevServer, "middlewares">) => {
  middlewares.use((req, res, next) => {
    const url = req.url ?? "";
    if (url !== "/graj" && !url.startsWith("/graj?")) return next();

    res.writeHead(301, { Location: `/graj/${url.slice("/graj".length)}` });
    res.end();
  });
};

const gamePathRedirect: Plugin = {
  name: "game-path-redirect",
  configureServer: redirectGamePath,
  configurePreviewServer: redirectGamePath,
};

// https://vite.dev/config/
export default defineConfig({
  base: "/",
  appType: "mpa",
  plugins: [react(), gamePathRedirect],
  build: {
    rollupOptions: {
      input: {
        home: fileURLToPath(new URL("./index.html", import.meta.url)),
        game: fileURLToPath(new URL("./graj/index.html", import.meta.url)),
      },
    },
  },
});
