import React from "react";
import { hydrateRoot, createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./site.css";
const root = document.getElementById("root");
const app = (
  <App path={location.pathname.replace(/\/index\.html$|\/$/, "") || "/"} />
);
if (root.children.length) hydrateRoot(root, app);
else createRoot(root).render(app);
