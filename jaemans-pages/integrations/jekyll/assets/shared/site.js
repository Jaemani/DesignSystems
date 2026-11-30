const root = document.documentElement;
const toggle = document.querySelector("[data-theme-toggle]");
const cookieName = "jaeman_pages_theme";

// The landing's paper-tear transition embeds this page and paints the wordmark
// itself; ?embedded=1 hides our copy so the two never double-print.
if (new URLSearchParams(window.location.search).has("embedded")) {
  root.dataset.embed = "1";
}

function readTheme() {
  const cookie = document.cookie
    .split("; ")
    .find((entry) => entry.startsWith(`${cookieName}=`));
  return cookie?.split("=")[1] === "light" ? "light" : "dark";
}

function applyTheme(theme) {
  root.dataset.theme = theme;
  if (!toggle) return;
  const nextTheme = theme === "dark" ? "light" : "dark";
  toggle.setAttribute("aria-label", `Switch to ${nextTheme} theme`);
  toggle.setAttribute("title", `Switch to ${nextTheme} theme`);
}

applyTheme(readTheme());

toggle?.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  document.cookie = `${cookieName}=${nextTheme}; Max-Age=31536000; Path=/; Domain=.jaemani.com; SameSite=Lax; Secure`;
  applyTheme(nextTheme);
});
