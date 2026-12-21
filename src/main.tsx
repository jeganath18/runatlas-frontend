import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

const publicPath = ["/", "/docs", "/docs/", "/compare", "/compare/"].includes(location.pathname);
if (!publicPath) {
  document.querySelectorAll("[data-public-seo]").forEach((node) => node.remove());
  document.title = "runatlas Console";
  if (!document.querySelector('meta[name="robots"]')) {
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    document.head.append(robots);
  }
}

createRoot(document.getElementById("root")!).render(<App />);
