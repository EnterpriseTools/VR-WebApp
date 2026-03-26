import "@axon-enterprise/styles/dist/base.css";
import "./vr-hub.css";
import { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";
import { AppProvider, LinkContext } from "@axon-enterprise/spark";
import App from "./App";

if (!window.__) window.__ = (s) => s;

const THEME_KEY = "vr-hub-theme";

function Root() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(THEME_KEY) || "light";
    } catch {
      return "light";
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {}
  }, [theme]);

  const isInternalLink = (to) => typeof to === "string" && to.startsWith("/");

  return (
    <MemoryRouter>
      <LinkContext.Provider value={{ isInternalLink }}>
        <AppProvider
          theme={theme}
          usageContext="station"
          systemStyle="standard"
          appElement="#root"
        >
          <App
            theme={theme}
            onToggleTheme={() =>
              setTheme((t) => (t === "light" ? "dark" : "light"))
            }
          />
        </AppProvider>
      </LinkContext.Provider>
    </MemoryRouter>
  );
}

createRoot(document.getElementById("root")).render(<Root />);
