const language = document.querySelector(".languages");
const translated = document.querySelectorAll("[data-zh]");
const englishTitle = document.title;
for (const node of translated) node.dataset.en = node.textContent;
function setLanguage(lang) {
  const zh = lang === "zh-CN";
  document.documentElement.lang = lang;
  document.title = zh ? document.body.dataset.titleZh : englishTitle;
  for (const node of translated) node.textContent = zh ? node.dataset.zh : node.dataset.en;
  for (const button of language.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
  }
  document.getElementById("dismiss")?.setAttribute("aria-label", zh ? "关闭" : "Close");
  language.setAttribute("aria-label", zh ? "语言" : "Language");
  document.querySelector("nav")?.setAttribute("aria-label", zh ? "站内导航" : "Sections");
}
language.hidden = false;
try {
  if (sessionStorage.getItem("lang") === "zh-CN") setLanguage("zh-CN");
} catch {}
language.addEventListener("click", event => {
  const lang = event.target.dataset.lang;
  if (!lang) return;
  setLanguage(lang);
  try { sessionStorage.setItem("lang", lang); } catch {}
});
window.addEventListener("pageshow", event => {
  if (event.persisted) {
    try { setLanguage(sessionStorage.getItem("lang") || "en"); } catch {}
  }
});
