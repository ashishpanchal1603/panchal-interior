"use strict";
const studies = [
  {
    "src": "residence",
    "alt": "Warm oak residence with low linen seating and slanting daylight",
    "label": "Residential interiors",
    "copy": "Plan the rooms together, from custom storage and furniture to finishes and installation."
  },
  {
    "src": "office",
    "alt": "Warm office reception with walnut joinery and glazed meeting rooms",
    "label": "Office & commercial",
    "copy": "Discuss access, operating needs and how the agreed fit-out will be sequenced."
  },
  {
    "src": "studio",
    "alt": "Contemporary dining room with timber cabinetry beside a garden opening",
    "label": "Home renovation",
    "copy": "Review what stays, what changes and how site work can be organized around the existing property."
  }
];

function setupDialogs() {
  document.querySelectorAll("[data-open]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const intent = trigger.dataset.open;
      const dialog = document.getElementById(intent === "quote-preview" ? "quote-preview" : "contact-dialog");
      if (!dialog || dialog.open) return;
      if (dialog.id === "contact-dialog") {
        dialog.querySelector("#contact-title").textContent = intent === "estimate" ? "Discuss a project estimate" : "Book a site visit";
        dialog.querySelector("#demo-review").hidden = true;
      }
      dialog.showModal();
    });
  });
  document.querySelectorAll("dialog [data-close]").forEach((button) => {
    button.addEventListener("click", () => button.closest("dialog").close());
  });

  document.querySelector("#demo-contact")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const values = [...new FormData(event.currentTarget).values()];
    const review = document.querySelector("#demo-review");
    const heading = document.createElement("h3");
    heading.textContent = "Sample enquiry review";
    const description = document.createElement("p");
    description.textContent = values.join(" · ");
    const status = document.createElement("p");
    status.className = "subtle";
    status.textContent = "Preview only. In production, opening WhatsApp prepares a draft. You still need to press Send in WhatsApp.";
    review.replaceChildren(heading, description, status);
    review.hidden = false;
  });
}

function setupGallery() {
  const tabs = [...document.querySelectorAll("[data-project]")];
  if (!tabs.length) return;
  const img = document.querySelector(".project-image img");
  const panel = document.querySelector("#work-panel");

  function select(index, focus = false) {
    const study = studies[index];
    tabs.forEach((tab, position) => {
      tab.setAttribute("aria-selected", String(index === position));
      tab.tabIndex = index === position ? 0 : -1;
    });
    img.src = "assets/" + study.src + ".jpg";
    img.alt = study.alt;
    document.querySelector("#work-title").textContent = study.label;
    document.querySelector("#work-copy").textContent = study.copy;
    panel.setAttribute("aria-labelledby", tabs[index].id);
    if (focus) tabs[index].focus();
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => select(index));
    tab.addEventListener("keydown", (event) => {
      let nextIndex = index;
      if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
      else if (event.key === "ArrowLeft") nextIndex = (index + tabs.length - 1) % tabs.length;
      else if (event.key === "Home") nextIndex = 0;
      else if (event.key === "End") nextIndex = tabs.length - 1;
      else return;
      event.preventDefault();
      select(nextIndex, true);
    });
  });
  document.querySelectorAll("[data-service]").forEach((link) => {
    link.addEventListener("click", () => select(Number(link.dataset.service)));
  });
  document.querySelectorAll(".mobile-nav a, .mobile-nav button").forEach((item) => {
    item.addEventListener("click", () => item.closest(".mobile-nav").removeAttribute("open"));
  });
}

function setupEstimator() {
  const root = document.querySelector("#estimator");
  if (!root) return;
  const choices = {
    "Full home": {label: "Property size", options: ["2BHK", "3BHK", "4BHK", "Villa / bungalow"], scopes: ["Kitchen", "Wardrobes", "Living room", "Bedroom furniture"]},
    Kitchen: {label: "Kitchen layout", options: ["Straight", "L-shaped", "U-shaped", "Parallel"], scopes: ["Cabinetry", "Storage fittings", "Countertop"]},
    Wardrobe: {label: "Wardrobe opening", options: ["Swing", "Sliding", "Walk-in"], scopes: ["Shelves", "Hanging space", "Drawers"]}
  };
  const state = {type: "Full home", property: "3BHK", scope: ["Kitchen", "Wardrobes"], finish: "Discuss with the team", dimensionA: "", dimensionB: ""};
  let step = 0;
  let reached = 0;
  const panels = root.querySelector("#est-panels");
  const next = root.querySelector("#est-next");
  const back = root.querySelector("#est-back");
  const status = root.querySelector("#est-status");
  const steps = [...root.querySelectorAll("[data-est-step]")];
  function chips(items, selected, key, className) {
    return '<div class="' + className + '">' + items.map((item) => {
      const on = Array.isArray(selected) ? selected.includes(item) : item === selected;
      return '<button type="button" class="choice' + (on ? ' is-selected' : '') + '" data-field="' + key + '" data-value="' + item + '" aria-pressed="' + on + '">' + item + '</button>';
    }).join("") + "</div>";
  }
  function updateSummary() {
    root.querySelector("#est-summary-type").textContent = state.type;
    root.querySelector("#est-summary-property").textContent = state.property;
    root.querySelector("#est-summary-selection").textContent = state.scope.join(", ") || "To discuss";
  }
  function render(focusHeading = false) {
    const option = choices[state.type];
    root.querySelector("#est-step-chip").textContent = "Step " + (step + 1) + " of 3";
    steps.forEach((button, index) => {
      button.disabled = index > reached;
      if (index === step) button.setAttribute("aria-current", "step");
      else button.removeAttribute("aria-current");
    });
    back.disabled = step === 0;
    next.textContent = ["Continue to Scope →", "Continue to Review →", "Reset sample"][step];
    if (step === 0) {
      panels.innerHTML = '<h2 tabindex="-1">Choose a project type</h2>' + chips(Object.keys(choices),state.type,"type","choice-grid") +
        '<p class="choices-label">' + option.label + '</p>' + chips(option.options,state.property,"property","row");
    } else if (step === 1) {
      const isHome = state.type === "Full home";
      const dimensions = isHome ? "" : '<div class="fields"><label>' + (state.type === "Kitchen" ? "Primary run (ft)" : "Width (ft)") +
        '<input type="number" min="0" step=".1" data-dimension="dimensionA"></label><label>' +
        (state.type === "Kitchen" ? "Additional run (ft)" : "Height (ft)") + '<input type="number" min="0" step=".1" data-dimension="dimensionB"></label></div>';
      panels.innerHTML = '<h2 tabindex="-1">Configure your scope</h2>' + dimensions + '<p class="choices-label">Included work</p>' +
        chips(option.scopes,state.scope,"scope","row") + '<p class="choices-label">Finish discussion</p>' +
        chips(["Discuss with the team","Simple and functional","Detailed finishes"],state.finish,"finish","row");
      panels.querySelectorAll("[data-dimension]").forEach((input) => { input.value = state[input.dataset.dimension]; });
    } else {
      panels.innerHTML = '<h2 tabindex="-1">Review your selections</h2><div class="panel flow"><p><strong id="est-review-type"></strong></p><p id="est-review-scope"></p><p id="est-review-dimensions"></p><p id="est-review-finish"></p></div><p class="subtle">This prototype reviews your scope only. No pricing is calculated, saved or sent.</p>';
      panels.querySelector("#est-review-type").textContent = state.type + " · " + state.property;
      panels.querySelector("#est-review-scope").textContent = "Selected work: " + (state.scope.join(", ") || "To discuss");
      panels.querySelector("#est-review-dimensions").textContent = [state.dimensionA,state.dimensionB].some(Boolean) ?
        "Dimensions entered (ft): " + (state.dimensionA || "—") + " / " + (state.dimensionB || "—") : "";
      panels.querySelector("#est-review-finish").textContent = "Finishes: " + state.finish;
    }
    updateSummary();
    if (focusHeading) panels.querySelector("h2").focus();
  }
  function go(index) {
    step = index;
    reached = Math.max(reached, index);
    status.textContent = "";
    render(true);
  }
  panels.addEventListener("click", (event) => {
    const button = event.target.closest("[data-field]");
    if (!button) return;
    const {field, value} = button.dataset;
    if (field === "type" && state.type !== value) {
      state.type = value;
      state.property = choices[value].options[0];
      state.scope = [];
      state.dimensionA = "";
      state.dimensionB = "";
      reached = 0;
    } else if (field === "scope") {
      state.scope = state.scope.includes(value) ? state.scope.filter((item) => item !== value) : [...state.scope, value];
    } else state[field] = value;
    render();
    [...panels.querySelectorAll("[data-field]")].find((choice) => choice.dataset.field === field && choice.dataset.value === value)?.focus();
  });
  panels.addEventListener("input", (event) => {
    if (event.target.dataset.dimension) state[event.target.dataset.dimension] = event.target.value;
  });
  back.addEventListener("click", () => go(Math.max(0,step-1)));
  next.addEventListener("click", () => {
    if (step < 2) return go(step+1);
    Object.assign(state,{type:"Full home",property:"3BHK",scope:["Kitchen","Wardrobes"],finish:"Discuss with the team",dimensionA:"",dimensionB:""});
    reached=0;
    go(0);
    status.textContent = "Sample selections reset.";
  });
  steps.forEach((button) => button.addEventListener("click", () => go(Number(button.dataset.estStep))));
  render();
}

function setupQuotation() {
  const root = document.querySelector("#quotation");
  if (!root) return;
  const rows = root.querySelector("#quote-rows");
  const discount = root.querySelector("#quote-discount");
  const template = root.querySelector("#quote-row-template");
  const format = new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0});
  const cap = (value,max) => Math.min(max,Math.max(0,Number(value) || 0));
  function update() {
    const items = [...rows.querySelectorAll("tr")].map((row) => {
      const inputs = row.querySelectorAll("input");
      const lineTotal = cap(inputs[1].value,99999) * cap(inputs[2].value,9999999);
      row.querySelector("output").textContent = format.format(lineTotal);
      return {name:inputs[0].value || "Untitled sample item",total:lineTotal};
    });
    const subtotal = items.reduce((sum,item) => sum + item.total,0);
    const reduction = subtotal * cap(discount.value,100) / 100;
    root.querySelector("#quote-subtotal").textContent = format.format(subtotal);
    root.querySelector("#quote-discount-value").textContent = format.format(reduction);
    root.querySelector("#quote-total").textContent = format.format(subtotal-reduction);
    return items;
  }
  root.addEventListener("input",update);
  root.querySelector("#quote-add").addEventListener("click", () => {
    rows.append(template.content.cloneNode(true));
    rows.lastElementChild.querySelector("input").focus();
    update();
  });
  rows.addEventListener("click", (event) => {
    const button = event.target.closest("[data-remove-line]");
    if (!button) return;
    const row = button.closest("tr");
    const target = row.nextElementSibling || row.previousElementSibling;
    row.remove();
    (target?.querySelector("input") || root.querySelector("#quote-add")).focus();
    update();
  });
  root.querySelector('[data-open="quote-preview"]').addEventListener("click", () => {
    const list = document.querySelector("#quote-preview-lines");
    const items = update();
    list.replaceChildren(...items.map((item) => {
      const element = document.createElement("p");
      element.textContent = item.name + " · " + format.format(item.total);
      return element;
    }));
    document.querySelector("#quote-preview-total").textContent = root.querySelector("#quote-total").textContent;
  });
  update();
}

function setupComparison() {
  const load = document.querySelector("#load-compare");
  if (!load) return;
  const grid = document.querySelector("#compare-grid");
  const phone = document.querySelector("#compare-phone");
  for (const side of ["left","right"]) {
    const select = document.querySelector("#compare-"+side);
    select.addEventListener("change", () => { document.querySelector("#frame-"+side).src = select.value; });
  }
  load.addEventListener("click", () => {
    const show = grid.hidden;
    grid.hidden = !show;
    load.setAttribute("aria-expanded",String(show));
    load.textContent = show ? "Hide comparison" : "Load comparison";
    phone.disabled = !show;
    if (show) for (const side of ["left","right"]) {
      const frame = document.querySelector("#frame-"+side);
      if (!frame.getAttribute("src")) frame.src = document.querySelector("#compare-"+side).value;
    }
  });
  phone.addEventListener("click", () => {
    phone.setAttribute("aria-pressed",String(grid.classList.toggle("phone")));
  });
}

setupDialogs();
setupGallery();
setupEstimator();
setupQuotation();
setupComparison();
