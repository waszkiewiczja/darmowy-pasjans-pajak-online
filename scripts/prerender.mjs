import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { createElement, StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const root = fileURLToPath(new URL("../", import.meta.url));
const indexPath = fileURLToPath(new URL("../dist/index.html", import.meta.url));
const vite = await createServer({
  root,
  appType: "custom",
  server: { middlewareMode: true, watch: null },
  logLevel: "error",
});

try {
  const { default: App } = await vite.ssrLoadModule("/src/App.tsx");
  const markup = renderToString(
    createElement(StrictMode, null, createElement(App, { pathname: "/" })),
  );
  const html = await readFile(indexPath, "utf8");
  const placeholder = '<div id="root"></div>';

  if (html.split(placeholder).length !== 2) {
    throw new Error("Nie znaleziono jednoznacznego kontenera strony głównej.");
  }

  await writeFile(
    indexPath,
    html.replace(placeholder, () => `<div id="root">${markup}</div>`),
  );
  console.log("Wygenerowano HTML strony głównej.");
} finally {
  await vite.close();
}
