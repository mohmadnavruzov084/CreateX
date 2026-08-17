import "./index.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Header } from "./components/header.tsx";
import { Hero } from "./components/hero.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Header />
    <Hero />
  </StrictMode>,
);
