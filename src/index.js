import React from "react";
import { createRoot } from "react-dom/client";
import "./style/tokens.css";
import App from "./App";
import { NavigationProvider } from "./context/NavigationContext";

const root = createRoot(document.querySelector("#root"));
root.render(
  <NavigationProvider>
    <App />
  </NavigationProvider>
);
