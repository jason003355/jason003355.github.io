const papers = {
  blackwell: { key: "Yin2026Blackwell", version: "v1", record: "25523227" },
  auctions: { key: "Yin2026Auctions", version: "v2", record: "25480008" }
};
const language = document.querySelector(".languages");
const modal = document.querySelector("dialog");
const citation = document.getElementById("bibtex");
const statusText = document.getElementById("status");
const dismiss = document.getElementById("dismiss");
const translated = document.querySelectorAll("[data-zh]");
for (const node of translated) node.dataset.en = node.textContent;

function setLanguage(lang) {
  const zh = lang === "zh-CN";
  document.documentElement.lang = lang;
  document.title = zh ? "Zihang Yin · 研究论文" : "Zihang Yin — Research Papers";
  for (const node of translated) node.textContent = zh ? node.dataset.zh : node.dataset.en;
  for (const button of language.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
  }
  dismiss.setAttribute("aria-label", zh ? "关闭" : "Close");
  language.setAttribute("aria-label", zh ? "语言" : "Language");
}
language.hidden = false;
language.addEventListener("click", event => {
  const lang = event.target.dataset.lang;
  if (lang) setLanguage(lang);
});

for (const button of document.querySelectorAll("[data-cite]")) {
  button.hidden = false;
  button.addEventListener("click", () => {
    const id = button.dataset.cite;
    const { key, version, record } = papers[id];
    const title = document.querySelector("#" + id + " h2 a").dataset.en;
    citation.textContent = `@misc{${key},
  author = {Yin, Zihang},
  title = {{${title}}},
  year = {2026},
  publisher = {Zenodo},
  version = {${version}},
  doi = {10.5281/zenodo.${record}},
  url = {https://doi.org/10.5281/zenodo.${record}}
}`;
    statusText.textContent = "";
    modal.showModal();
  });
}
dismiss.addEventListener("click", () => modal.close());
modal.addEventListener("click", event => {
  if (event.target !== modal) return;
  const box = modal.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom) modal.close();
});
document.getElementById("copy").addEventListener("click", async () => {
  const zh = document.documentElement.lang === "zh-CN";
  try {
    await navigator.clipboard.writeText(citation.textContent);
    statusText.textContent = zh ? "已复制" : "Copied";
  } catch {
    window.getSelection().selectAllChildren(citation);
    statusText.textContent = zh ? "已选中，请手动复制" : "Text selected. Copy manually.";
  }
});
