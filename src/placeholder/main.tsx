import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./placeholder.css";
import { PlaceholderApp } from "./PlaceholderApp";

const rootEl = document.getElementById("root")!;
const tree = (
  <StrictMode>
    <PlaceholderApp />
  </StrictMode>
);

if (
  rootEl.hasChildNodes() &&
  rootEl.innerHTML.trim() !== "<!--ssr-outlet-->"
) {
  hydrateRoot(rootEl, tree);
} else {
  createRoot(rootEl).render(tree);
}
