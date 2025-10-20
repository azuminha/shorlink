import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
//import "./index.css";
//import App from "./App.jsx";
import AddUrl from "./components/AddUrl.jsx";
import ShowUrl from "./components/ShowUrl.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ShowUrl />
  </StrictMode>
);
