import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Ebauche } from "./screens/Ebauche/Ebauche";

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <Ebauche />
  </StrictMode>,
);
