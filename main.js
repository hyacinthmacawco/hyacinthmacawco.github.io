let divisions = [];
let platforms = [];
let products = [];

const state = { view: "divisions", selection: "", product: "", about: false };
const tabs = document.querySelector("#product-tabs");
const bottomItems = document.querySelector("#bottom-items");
const productActions = document.querySelector("#product-actions");
const partsList = document.querySelector("#parts-list");
const browseView = document.querySelector("#browse-view");
const aboutView = document.querySelector("#about-view");
const siteTitle = document.querySelector("#site-title");

function renderBottomBar() {
  bottomItems.replaceChildren();
  const modeButton = document.querySelector("#mode-buttons");
  modeButton.replaceChildren();

  const button = document.createElement("button");
  button.type = "button";
  button.className = "mode-button";
  button.innerHTML = state.view === "platforms"
    ? '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>'
    : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-5h6v5M8 10h.01M16 10h.01"/></svg>';
  button.setAttribute("aria-label", "Switch to " + (state.view === "platforms" ? "divisions" : "platforms"));
  button.title = "Switch to " + (state.view === "platforms" ? "Divisions" : "Platforms");
  button.addEventListener("click", () => {
    state.view = state.view === "platforms" ? "divisions" : "platforms";
    const items = state.view === "platforms" ? platforms : divisions;
    state.selection = items[0]?.name || items[0] || "";
    renderBottomBar();
    renderProducts();
  });
  modeButton.append(button);

  const items = state.view === "platforms" ? platforms : divisions;
  for (const item of items) {
    const name = typeof item === "string" ? item : item.name;
    const choice = document.createElement("button");
    choice.type = "button";
    choice.className = "bottom-item choice-tab" + (!state.about && state.selection === name ? " selected" : "");
    choice.setAttribute("aria-pressed", String(state.selection === name));
    if (typeof item === "object" && item.icon) {
      const icon = document.createElement("img");
      icon.src = item.icon;
      icon.alt = "";
      icon.setAttribute("aria-hidden", "true");
      choice.append(icon);
    }
    const label = document.createElement("span");
    label.className = "item-label";
    label.textContent = name;
    choice.append(label);
    choice.addEventListener("click", () => {
      state.about = false;
      state.selection = name;
      renderView();
      renderBottomBar();
      renderProducts();
    });
    bottomItems.append(choice);
  }
}

function renderProducts() {
  const visible = products.filter(product =>
    state.view === "platforms" ? product.platform === state.selection : product.division === state.selection
  );
  if (!visible.some(product => product.name === state.product)) state.product = visible[0]?.name || "";
  tabs.replaceChildren();

  for (const product of visible) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "product-tab" + (!state.about && state.product === product.name ? " active" : "");
    button.id = "tab-" + product.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", String(!state.about && state.product === product.name));
    button.textContent = product.name;
    button.addEventListener("click", () => {
      state.about = false;
      state.product = product.name;
      renderView();
      renderBottomBar();
      renderProducts();
    });
    tabs.append(button);
  }

  const product = visible.find(item => item.name === state.product);
  productActions.replaceChildren();
  partsList.replaceChildren();
  if (!product) return;

  const addAction = (url, label, svg) => {
    if (!url) return;
    const link = document.createElement("a");
    link.className = "product-action";
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", label);
    link.title = label;
    link.innerHTML = svg;
    productActions.append(link);
  };

  addAction(product.url, "Open " + product.name, '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>');
  addAction(product.source, "View " + product.name + " source code", '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/></svg>');

  for (const part of product.parts || []) {
    const element = document.createElement("div");
    element.className = "part";
    if (part.url) {
      const link = document.createElement("a");
      link.href = part.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = part.title;
      element.append(link);
    } else {
      element.textContent = part.title;
    }
    partsList.append(element);
  }
  if (!(product.parts || []).length) {
    const element = document.createElement("div");
    element.className = "empty-parts";
    element.textContent = "No parts listed";
    partsList.append(element);
  }
}

function renderAbout() {
  const list = document.querySelector("#about-list");
  list.replaceChildren();
  for (const division of divisions) {
    const name = typeof division === "string" ? division : division.name;
    const item = document.createElement("li");
    const heading = document.createElement("strong");
    heading.textContent = name;
    item.append(heading);
    const nested = document.createElement("ul");
    for (const product of products.filter(entry => entry.division === name)) {
      const productItem = document.createElement("li");
      productItem.textContent = product.name;
      nested.append(productItem);
    }
    item.append(nested);
    list.append(item);
  }
}

function renderView() {
  browseView.hidden = state.about;
  aboutView.hidden = !state.about;
  siteTitle.setAttribute("aria-pressed", String(state.about));
}

siteTitle.addEventListener("click", () => {
  state.about = !state.about;
  renderView();
  renderBottomBar();
  renderProducts();
});

async function initialize() {
  try {
    const response = await fetch("data.yaml");
    if (!response.ok) throw new Error("Could not load data.yaml (" + response.status + ")");
    const data = jsyaml.load(await response.text());
    if (data.company) {
      document.title = data.company.name || document.title;
      siteTitle.setAttribute("aria-label", "About " + (data.company.name || "the company"));
      const logo = siteTitle.querySelector("img");
      if (logo) logo.src = "files/favicon-transparent.png";
      const favicon = document.querySelector('link[rel="icon"]');
      if (favicon) favicon.href = "files/favicon-transparent.png";
    }
    divisions = data.divisions || [];
    platforms = data.platforms || [];
    products = data.products || [];
    state.selection = divisions[0] || "";
    state.product = products.find(product => product.division === state.selection)?.name || "";
    renderAbout();
    renderBottomBar();
    renderProducts();
  } catch (error) {
    console.error(error);
    partsList.textContent = "Company data could not be loaded.";
  }
}

initialize();
