const preference = window.matchMedia("(prefers-color-scheme: dark)");
const icons = Array.from(document.querySelectorAll<HTMLLinkElement>('link[rel="icon"]'));
const activeIcon = document.createElement("link");
activeIcon.rel = "icon";
activeIcon.type = "image/png";

export function syncFavicon() {
  const saved = localStorage.getItem("theme");
  const dark = saved === "dark" || (saved !== "light" && preference.matches);
  activeIcon.href = dark ? "/favicon-white.png" : "/favicon-black.png";
}

syncFavicon();
icons.forEach((icon) => icon.remove());
document.head.append(activeIcon);
preference.addEventListener("change", syncFavicon);
window.addEventListener("storage", (event) => {
  if (event.key === "theme" || event.key === null) syncFavicon();
});
