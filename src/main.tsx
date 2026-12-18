import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/base.css";
import "./styles/projects.css";
import "./styles/notes.css";
import "./styles/responsive.css";
import "./styles/home.css";
import "./styles/carousel.css";
import "./styles/motion.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
