import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { PlaceholderApp } from "./PlaceholderApp";

export function render(): string {
  return renderToString(
    <StrictMode>
      <PlaceholderApp />
    </StrictMode>
  );
}
