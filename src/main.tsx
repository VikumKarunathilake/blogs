import { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import { App } from "./App";
import "./../assets/css/style.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Missing React root element");
}

hydrateRoot(
  rootElement,
  <StrictMode>
    <App initialPath={window.location.pathname} />
  </StrictMode>,
);
