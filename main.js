const divisions = [
  { name: "Indigo Bunting" },
  { name: "Bowerbird" },
  { name: "Gray Catbird" },
  { name: "Emerald Tanager" }
];

const platforms = [
  { name: "YouTube", icon: "https://cdn.simpleicons.org/youtube/ffffff" },
  { name: "Substack", icon: "https://cdn.simpleicons.org/substack/ffffff" },
  { name: "JSDelivr", icon: "https://cdn.simpleicons.org/jsdelivr/ffffff" },
  { name: "Itch", icon: "https://cdn.simpleicons.org/itchdotio/ffffff" },
  { name: "Progressive Web App", icon: "https://cdn.simpleicons.org/pwa/ffffff" }
];

// Product entries are maintained here as structured data.
// Each entry is rendered as a direct link when its URL is available.
const products = [
  {
    name: "Alien Story",
    division: "Emerald Tanager",
    platform: "YouTube",
    url: "https://youtube.com/playlist?list=PLPcY3PoVN_Tc",
    parts: [
      { title: "S1 E1", url: "https://youtube.com/watch?v=jt8U74ubDww" },
      { title: "S1 E2", url: "https://youtube.com/watch?v=7uk1fLECDB4" },
      { title: "S1 E3", url: "https://youtube.com/watch?v=ilUO6GlyfPE" },
      { title: "S1 E4", url: "https://youtube.com/watch?v=PiTskOhBd18" },
      { title: "S1 E5", url: "https://youtube.com/watch?v=awOJ1wnX6Vc" },
      { title: "S1 E6", url: "https://youtube.com/watch?v=G-sF_yTvLQ4" },
      { title: "S1 E7", url: "https://youtube.com/watch?v=OzEl3uwB26M" },
      { title: "S2 E1", url: "https://youtube.com/watch?v=M0Bt6pUDxXE" },
      { title: "S2 E2", url: "https://youtube.com/watch?v=kjv-Z4XkQJo" },
      { title: "S2 E3", url: "https://youtube.com/watch?v=kJk43yq5Igo" },
      { title: "S2 E4", url: "https://youtube.com/watch?v=M3Bdyh72QoY" },
      { title: "S2 E5", url: "https://youtube.com/watch?v=P-pkz4CTpLs" }
    ]
  },
  {
    name: "Rustbucket",
    division: "Emerald Tanager",
    platform: "Itch",
    url: "https://hyacinthmacawco.itch.io/rustbucket",
    source: "https://github.com/hyacinthmacawco/rustbucket",
    parts: [
      { title: "Rustbucket", url: "https://hyacinthmacawco.itch.io/rustbucket" }
    ]
  },
  {
    name: "The Identity Knot",
    division: "Bowerbird",
    platform: "YouTube",
    url: "https://youtube.com/playlist?list=PLcFHgJVd29l0",
    parts: [
      { title: "S1 E1", url: "https://youtube.com/watch?v=XIS6J-PcbPs" }
    ]
  },
  {
    name: "Placebo",
    division: "Gray Catbird",
    platform: "Substack",
    url: "https://hmplacebo.substack.com",
    parts: [
      { title: "It's Tiiime!", url: "https://hmplacebo.substack.com/p/its-tiiime" },
      { title: "Some Meditative/Frustrating Writing/Reading", url: "https://hmplacebo.substack.com/p/some-meditativefrustrating-writingreading" },
      { title: "A Catma", url: "https://hmplacebo.substack.com/p/a-dogma-of-bruno" }
    ]
  },
  {
    name: "Salp",
    division: "Indigo Bunting",
    platform: "JSDelivr",
    parts: []
  },
  {
    name: "Coral",
    division: "Indigo Bunting",
    platform: "Progressive Web App",
    url: "https://coral.hyacinthmacawco-63f.workers.dev",
    source: "https://github.com/hyacinthmacawco/coral",
    parts: []
  },
  {
    name: "Piddock",
    division: "Indigo Bunting",
    platform: "Progressive Web App",
    url: "https://piddock.hyacinthmacawco-63f.workers.dev",
    source: "https://github.com/hyacinthmacawco/piddock",
    parts: [
      { title: "v0.0.1", url: "https://github.com/hyacinthmacawco/piddock/releases/tag/v0.0.1" },
      { title: "v0.0.2", url: "https://github.com/hyacinthmacawco/piddock/releases/tag/v0.0.2" }
    ]
  }
];

const state = { view: "platforms", selection: platforms[0].name, product: products[0].name, about: false };
const tabs = document.querySelector("#product-tabs");
const bottomItems = document.querySelector("#bottom-items");
const productLink = document.querySelector("#product-link");
const productActions = document.querySelector("#product-actions");
const partsList = document.querySelector("#parts-list");
const browseView = document.querySelector("#browse-view");
const aboutView = document.querySelector("#about-view");
const siteTitle = document.querySelector("#site-title");

function renderBottomBar() {
  const items = state.view === "platforms" ? platforms : divisions;
  bottomItems.replaceChildren();

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "bottom-item view-toggle";
  toggle.setAttribute("aria-label", "Switch to " + (state.view === "platforms" ? "divisions" : "platforms"));
  const toggleIcon = document.createElement("span");
  toggleIcon.className = "item-icon";
  toggleIcon.setAttribute("aria-hidden", "true");
  toggleIcon.textContent = state.view === "platforms" ? "⇄" : "⇆";
  const toggleLabel = document.createElement("span");
  toggleLabel.className = "item-label";
  toggleLabel.textContent = state.view === "platforms" ? "Platforms" : "Divisions";
  toggle.append(toggleIcon, toggleLabel);
  toggle.addEventListener("click", () => {
    state.view = state.view === "platforms" ? "divisions" : "platforms";
    state.selection = state.view === "platforms" ? platforms[0].name : divisions[0].name;
    renderBottomBar();
    renderProducts();
  });
  bottomItems.append(toggle);

  for (const item of items) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "bottom-item" + (state.selection === item.name ? " selected" : "");
    button.setAttribute("aria-pressed", String(state.selection === item.name));
    const icon = document.createElement("span");
    icon.className = "item-icon";
    icon.setAttribute("aria-hidden", "true");
    if (state.view === "platforms" && item.icon) {
      const image = document.createElement("img");
      image.src = item.icon;
      image.alt = "";
      icon.append(image);
    } else {
      icon.textContent = "✳";
    }
    const label = document.createElement("span");
    label.className = "item-label";
    label.textContent = item.name;
    button.append(icon, label);
    button.addEventListener("click", () => {
      state.selection = item.name;
      renderBottomBar();
      renderProducts();
    });
    bottomItems.append(button);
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
    button.className = "product-tab" + (state.product === product.name ? " active" : "");
    button.id = "tab-" + product.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", String(state.product === product.name));
    button.textContent = product.name;
    button.addEventListener("click", () => {
      state.product = product.name;
      renderProducts();
    });
    tabs.append(button);
  }

  const product = visible.find(item => item.name === state.product);
  productLink.hidden = true;
  productLink.removeAttribute("href");
  productLink.textContent = "";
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

  for (const part of product.parts) {
    const element = document.createElement("div");
    element.className = "part";
    element.textContent = part.title;
    if (part.url) {
      const link = document.createElement("a");
      link.href = part.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = part.title;
      element.replaceChildren(link);
    }
    partsList.append(element);
  }
  if (!product.parts.length) {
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
    const item = document.createElement("li");
    const heading = document.createElement("strong");
    heading.textContent = division.name;
    item.append(heading);
    const nested = document.createElement("ul");
    for (const product of products.filter(entry => entry.division === division.name)) {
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

const toggleAbout = event => {
  event.preventDefault();
  state.about = !state.about;
  renderView();
};
siteTitle.addEventListener("click", toggleAbout);

renderAbout();
renderBottomBar();
renderProducts();
