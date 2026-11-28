import React from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import App from "./App";
import { isServicesRoute } from "./routes";
import { initializeSite } from "./behavior/site";

const root = createRoot(document.getElementById("root"));
const isServices = isServicesRoute(window.location.pathname);

flushSync(() => root.render(<App isServices={isServices} />));
initializeSite();
