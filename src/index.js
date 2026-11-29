import React from "react";
import ReactDOM from "react-dom";
import "./style/tokens.css";
import App from "./App";
import { NavigationProvider } from "./context/NavigationContext";

ReactDOM.render(
  <NavigationProvider>
    <App />
  </NavigationProvider>,
  document.querySelector("#root")
);
