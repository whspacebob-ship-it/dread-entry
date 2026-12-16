// Sequencer 4.2.2 exposes the registered files, so browsing requires no file requests.
function localWebm(path) {
  if (typeof path !== "string" || !/\.webm$/i.test(path) || path.length > 1024) return false;
  try {
    const clean = decodeURIComponent(path);
    if (/[%:\\?#<>"\u0000-\u001f\u007f]/.test(clean)) return false;
    return clean.split("/").every(part => part.trim() && !/^\.{1,2}$/.test(part.trim()));
  } catch {
    return false;
  }
}

function label(path) {
  return decodeURIComponent(path).split("/").pop().slice(0, -5).replace(/_+/g, " ");
}

export function wireLibrary(root) {
  const host = root.querySelector("[data-library]");
  const input = root.querySelector("[name=overlay]");
  if (!host || !input) return;
  function notice(text) {
    const info = document.createElement("small");
    info.textContent = text;
    host.replaceChildren(info);
  }
  const missing = "JB2A indisponible dans Sequencer. Tu peux saisir un chemin WebM.";
  let db;
  try {
    db = globalThis.Sequencer?.Database;
    if (typeof db?.getAllFileEntries !== "function" || db.entryExists?.("jb2a") === false) {
      return notice(missing);
    }
  } catch {
    return notice(missing);
  }

  const filter = document.createElement("input");
  filter.type = "search";
  filter.placeholder = "JB2A · fog, fire…";
  filter.setAttribute("aria-label", "Chercher un effet JB2A par nom de fichier ou de dossier");
  const choices = document.createElement("select");
  choices.setAttribute("aria-label", "Effets WebM de JB2A");
  choices.add(new Option("Parcourir JB2A", ""));
  const apply = document.createElement("button");
  apply.type = "button";
  apply.textContent = "Utiliser";
  apply.disabled = true;
  host.replaceChildren(filter, choices, apply);

  let index;
  function update() {
    choices.title = choices.value;
    apply.disabled = !choices.value;
  }
  function search() {
    if (!index) {
      try {
        const files = db.getAllFileEntries("jb2a");
        index = Array.from(new Set(files.filter(localWebm)), path => ({
          path, name: label(path), key: decodeURIComponent(path).toLowerCase()
        }));
      } catch {
        return notice(missing);
      }
      if (!index.length) return notice("Aucun WebM local dans JB2A. Tu peux saisir un chemin manuellement.");
      const compare = new Intl.Collator("fr", {numeric: true}).compare;
      index.sort((a,b) => compare(a.name,b.name));
    }
    const words = filter.value.toLowerCase().split(/\s+/).filter(Boolean);
    const matches = index.filter(row => words.every(w => row.key.includes(w)));
    const options = matches.slice(0, 80).map(row => {
      const option = new Option(row.name, row.path);
      option.title = row.path;
      return option;
    });
    if (!matches.length || matches.length > options.length) {
      const info = new Option(matches.length ? "80 sur " + matches.length + " · Affine la recherche" : "Aucun résultat", "");
      info.disabled = true;
      options.push(info);
    }
    choices.replaceChildren(...options);
    choices.selectedIndex = 0;
    update();
  }
  const load = () => { if (!index) search(); };
  filter.addEventListener("focus", load);
  filter.addEventListener("input", search);
  filter.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      event.preventDefault();
      apply.click();
    }
  });
  choices.addEventListener("focus", load);
  choices.addEventListener("pointerdown", load);
  choices.addEventListener("change", update);
  apply.addEventListener("click", () => {
    const path = choices.value;
    if (!localWebm(path) || !index?.some(row => row.path === path)) return;
    input.value = path;
    input.dispatchEvent(new Event("change", {bubbles: true}));
  });
}
