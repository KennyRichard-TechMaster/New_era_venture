import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { SiteProvider } from "./context/SiteContext";
import App from "./App";

export function render(url: string) {
  return renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <SiteProvider>
          <App />
        </SiteProvider>
      </StaticRouter>
    </React.StrictMode>,
  );
}
