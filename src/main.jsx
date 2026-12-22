import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./shadcn.css";
import "./styles.css";
import App from "./app.jsx";

const root = document.getElementById("root");
if (root.hasChildNodes()) {
  hydrateRoot(root, <App />);
} else {
  createRoot(root).render(<App />);
}
