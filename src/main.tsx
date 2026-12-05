import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

const root = document.getElementById("root")!;
const pathname = window.location.pathname;
const app = (
  <StrictMode>
    <App pathname={pathname} />
  </StrictMode>
);

if (root.hasChildNodes() && pathname.replace(/\/+$/, "") !== "/graj") {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
