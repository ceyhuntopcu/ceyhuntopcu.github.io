import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { Resume } from "./ui/Resume";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Resume />
  </StrictMode>,
);
