import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/700.css";
import "./index.css";
import App from "./App";
import { url } from "./lib/url";

const root = document.getElementById("root")!;

// Old hash links (#/blog/x) keep working.
// Strict allowlist: anything looser lets "#/\\host" become an off-site redirect.
if (/^#\/[\w\/-]*$/.test(location.hash)) {
  location.replace(url(location.hash.slice(1)));
} else {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const app = <App path={location.pathname.slice(base.length)} />;
  // The dev server ships an empty shell; production ships prerendered HTML.
  if (root.firstElementChild) hydrateRoot(root, app);
  else createRoot(root).render(app);
}
