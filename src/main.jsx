import React from "react";
import ReactDOM from "react-dom/client";
import { Toaster } from "react-hot-toast";
import App from "./App.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
    <Toaster
      position="bottom-center"
      toastOptions={{
        style: { background: "rgb(var(--surface-2))", color: "rgb(var(--fg))", border: "1px solid var(--line)" },
      }}
    />
  </React.StrictMode>
);
