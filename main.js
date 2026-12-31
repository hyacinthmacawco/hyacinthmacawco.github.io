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
    url: "https://www.youtube.com/@hmemeraldtanager",
    entries: [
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
    entries: [
      { title: "Rustbucket", url: "https://hyacinthmacawco.itch.io/rustbucket" }
    ]
  },
  {
    name: "The Identity Knot",
    division: "Bowerbird",
    platform: "YouTube",
    url: "https://www.youtube.com/@hmbowerbird",
    entries: [
      { title: "S1 E1", url: "https://youtube.com/watch?v=XIS6J-PcbPs" }
    ]
  },
  {
    name: "Placebo",
    division: "Gray Catbird",
    platform: "Substack",
    url: "https://hmplacebo.substack.com/",
    entries: [
      { title: "It's Tiiime!", url: "https://hmplacebo.substack.com/p/its-tiiime" },
      { title: "Some Meditative/Frustrating Writing/Reading", url: "https://hmplacebo.substack.com/p/some-meditativefrustrating-writingreading" },
      { title: "A Catma", url: "https://hmplacebo.substack.com/p/a-dogma-of-bruno" }
    ]
  },
  {
    name: "Salp",
    division: "Indigo Bunting",
    platform: "JSDelivr",
    entries: []
  },
  {
    name: "Coral",
    division: "Indigo Bunting",
    platform: "Progressive Web App",
    url: "https://coral.hyacinthmacawco-63f.workers.dev",
    entries: []
  },
  {
    name: "Piddock",
    division: "Indigo Bunting",
    platform: "Progressive Web App",
    url: "https://piddock.hyacinthmacawco-63f.workers.dev",
    entries: [
      { title: "v0.0.1", url: "https://github.com/hyacinthmacawco/piddock/releases/tag/v0.0.1" },
      { title: "v0.0.2", url: "https://github.com/hyacinthmacawco/piddock/releases/tag/v0.0.2" }
    ]
  }
];

const state = { view: "platforms", selection: platforms[0].name, product: products[0].name, about: false };
const tabs = document.querySelector("#product-tabs");
const bottomItems = document.querySelector("#bottom-items");
const productLink = document.querySelector("#product-link");
const partsList = document.querySelector("#parts-list");
const browseView = document.querySelector("#browse-view");
const aboutView = document.querySelector("#about-view");
const siteTitle = document.querySelector("#site-title");

function renderBottomBar() {
  const items = state.view === "platforms" ? platforms : divisions;
  bottomItems.replaceChildren();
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
  productLink.hidden = !product?.url;
  productLink.removeAttribute("href");
  productLink.textContent = "";
  partsList.replaceChildren();

  if (!product) return;
  if (product.url) {
    productLink.href = product.url;
    productLink.textContent = "Open " + product.name;
  }

  for (const entry of product.entries) {
    const li = document.createElement("li");
    const link = document.createElement("a");
    link.href = entry.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = entry.title;
    li.append(link);
    partsList.append(li);
  }
  if (!product.entries.length) {
    const li = document.createElement("li");
    li.className = "empty-parts";
    li.textContent = "No entries listed";
    partsList.append(li);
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

siteTitle.addEventListener("click", () => {
  state.about = !state.about;
  renderView();
});

document.querySelectorAll(".view-switch button").forEach(button => {
  button.addEventListener("click", () => {
    state.view = button.dataset.view;
    state.selection = state.view === "platforms" ? platforms[0].name : divisions[0].name;
    document.querySelectorAll(".view-switch button").forEach(item =>
      item.setAttribute("aria-pressed", String(item === button))
    );
    renderBottomBar();
    renderProducts();
  });
});

renderAbout();
renderBottomBar();
renderProducts();
