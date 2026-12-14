import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { Providers } from "./app/providers.jsx";

createRoot(document.getElementById("root")).render(
  <Providers>
    <StrictMode>
      <App />
    </StrictMode>
  </Providers>,
);
