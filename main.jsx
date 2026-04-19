import React from "react";
import { createRoot } from "react-dom/client";
import BillGenerator from "./bill_generator_1.jsx";

if (!window.storage) {
  window.storage = {
    get: async () => ({ value: null }),
    set: async () => {},
  };
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BillGenerator />
  </React.StrictMode>
);
