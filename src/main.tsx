import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import "./main.css";

import Routes from "./routes";
import Header from "./components/layout/header";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Header />
      <Routes />
    </BrowserRouter>
  </StrictMode>,
);
