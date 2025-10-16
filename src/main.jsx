import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { ProviderProducts } from "./Context/ProductsContext";
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ProviderProducts>
      <App />
    </ProviderProducts>
  </React.StrictMode>
);
