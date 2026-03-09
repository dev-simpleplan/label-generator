const MM_TO_PX_SCREEN = 3.78;
let currentScale = 1;

const CURRENCIES = [
  { symbol: "$", name: "USD ($)" },
  { symbol: "\u20b9", name: "INR (\u20b9)" },
  { symbol: "\u20ac", name: "EUR (\u20ac)" },
  { symbol: "\u00a3", name: "GBP (\u00a3)" },
  { symbol: "\u00a5", name: "JPY (\u00a5)" }
];

const GOOGLE_FONTS = [
  "Roboto",
  "Poppins",
  "Montserrat",
  "Lato",
  "Oswald",
  "Nunito",
  "Playfair Display",
  "Source Sans 3"
];

const sizes = [
  { id: "50x25", name: "50mm x 25mm", widthMm: 50, heightMm: 25 },
  { id: "60x40", name: "60mm x 40mm", widthMm: 60, heightMm: 40 },
  { id: "75x50", name: "75mm x 50mm", widthMm: 75, heightMm: 50 },
  { id: "100x50", name: "100mm x 50mm", widthMm: 100, heightMm: 50 }
];

const templates = [
  {
    id: "price-tag",
    name: "Price Tag",
    bgColor: "#ffffff",
    elements: [
      { type: "title", content: "Premium Coffee", x: 4, y: 4, w: 50, h: 7, fontSize: 14, fontFamily: "Montserrat" },
      { type: "description", content: "250g | Arabica Blend", x: 4, y: 12, w: 45, h: 6, fontSize: 10, color: "#333333" },
      { type: "price", content: "12.99", currency: "$", x: 40, y: 26, w: 18, h: 8, fontSize: 16, align: "right" },
      { type: "barcode", content: "890123456789", x: 4, y: 20, w: 34, h: 12 }
    ]
  },
  {
    id: "shipping-standard",
    name: "Shipping Standard",
    bgColor: "#ffffff",
    elements: [
      { type: "title", content: "SHIP TO", x: 4, y: 3, w: 20, h: 5, fontSize: 12 },
      {
        type: "description",
        content: "John Doe\n24 Park St\nBengaluru 560001\nIndia",
        x: 4,
        y: 8,
        w: 36,
        h: 18,
        fontSize: 8.5
      },
      { type: "qrcode", content: "TRACK:SHIP-102938", x: 42, y: 8, w: 14, h: 14 },
      { type: "barcode", content: "102938475610", x: 4, y: 28, w: 52, h: 9 }
    ]
  },
  {
    id: "shipping-return",
    name: "Return Label",
    bgColor: "#ffffff",
    elements: [
      { type: "title", content: "RETURN TO", x: 4, y: 3, w: 30, h: 5, fontSize: 11 },
      {
        type: "description",
        content: "Acme Fulfillment Center\nDock 4, North Hub\nMumbai 400001",
        x: 4,
        y: 9,
        w: 36,
        h: 14,
        fontSize: 8.5
      },
      { type: "title", content: "RMA #A-55621", x: 4, y: 24, w: 24, h: 5, fontSize: 10, color: "#b00020" },
      { type: "barcode", content: "RET556219912", x: 4, y: 30, w: 52, h: 8 }
    ]
  },
  {
    id: "address-compact",
    name: "Address Compact",
    bgColor: "#ffffff",
    elements: [
      { type: "title", content: "DELIVER TO", x: 3, y: 3, w: 24, h: 5, fontSize: 10 },
      {
        type: "description",
        content: "Aarav Sharma\n78 Lake View Road\nPune 411045",
        x: 3,
        y: 9,
        w: 32,
        h: 14,
        fontSize: 8
      },
      { type: "barcode", content: "411045780021", x: 3, y: 24, w: 40, h: 8 }
    ]
  },
  {
    id: "product-minimal",
    name: "Product Minimal",
    bgColor: "#ffffff",
    elements: [
      { type: "title", content: "HERBAL TEA", x: 4, y: 4, w: 52, h: 7, fontSize: 15, align: "center", fontFamily: "Playfair Display" },
      { type: "description", content: "Net Wt 100g", x: 4, y: 13, w: 52, h: 5, fontSize: 9, align: "center", color: "#555555" },
      { type: "qrcode", content: "https://brand.example/tea", x: 6, y: 20, w: 14, h: 14 },
      { type: "barcode", content: "769234980112", x: 24, y: 22, w: 32, h: 10 }
    ]
  },
  {
    id: "product-qr-highlight",
    name: "Product QR Highlight",
    bgColor: "#f5f5f5",
    elements: [
      { type: "title", content: "SCAN FOR DETAILS", x: 4, y: 4, w: 52, h: 6, fontSize: 12, align: "center", fontFamily: "Oswald" },
      { type: "qrcode", content: "https://example.com/p/sku-8831", x: 21, y: 11, w: 18, h: 18 },
      { type: "description", content: "SKU-8831", x: 4, y: 31, w: 52, h: 5, fontSize: 9, align: "center" }
    ]
  },
  {
    id: "inventory-bin",
    name: "Inventory Bin Label",
    bgColor: "#ffffff",
    elements: [
      { type: "title", content: "BIN A-14", x: 4, y: 4, w: 28, h: 7, fontSize: 15, fontFamily: "Oswald" },
      { type: "description", content: "Item: Hex Bolt M8\nQty: 450", x: 4, y: 12, w: 30, h: 12, fontSize: 9 },
      { type: "barcode", content: "BINA1400450", x: 4, y: 27, w: 52, h: 9 }
    ]
  },
  {
    id: "shelf-price",
    name: "Shelf Price Label",
    bgColor: "#fffdf5",
    elements: [
      { type: "title", content: "ORGANIC HONEY", x: 4, y: 4, w: 52, h: 6, fontSize: 11, fontFamily: "Nunito" },
      { type: "description", content: "500g", x: 4, y: 11, w: 20, h: 5, fontSize: 9 },
      { type: "price", content: "7.99", currency: "$", x: 32, y: 10, w: 24, h: 8, fontSize: 18, align: "right", color: "#1a3d7c" },
      { type: "barcode", content: "500991127600", x: 4, y: 23, w: 52, h: 10 }
    ]
  },
  {
    id: "offer-tag",
    name: "Offer Tag",
    bgColor: "#fff7f7",
    elements: [
      { type: "title", content: "LIMITED OFFER", x: 4, y: 3, w: 52, h: 6, fontSize: 12, align: "center", color: "#b00020", fontFamily: "Oswald" },
      { type: "price", content: "19.99", currency: "$", x: 4, y: 12, w: 24, h: 8, fontSize: 16, color: "#b00020" },
      { type: "cutPrice", content: "24.99", currency: "$", x: 30, y: 13, w: 24, h: 7, fontSize: 12, color: "#666666" },
      { type: "barcode", content: "199924995510", x: 4, y: 24, w: 52, h: 10 }
    ]
  },
  {
    id: "pharmacy-rx",
    name: "Pharmacy Rx",
    bgColor: "#ffffff",
    elements: [
      { type: "title", content: "RX LABEL", x: 4, y: 3, w: 25, h: 5, fontSize: 11, color: "#0f4c81" },
      {
        type: "description",
        content: "Patient: Jane Smith\nDrug: Amoxicillin 500mg\nDose: 1 capsule twice daily",
        x: 4,
        y: 9,
        w: 42,
        h: 15,
        fontSize: 8
      },
      { type: "qrcode", content: "RX-REFILL-29301", x: 48, y: 9, w: 10, h: 10 },
      { type: "barcode", content: "RX293019201", x: 4, y: 28, w: 52, h: 9 }
    ]
  },
  {
    id: "food-pack",
    name: "Food Pack Label",
    bgColor: "#fcfff6",
    elements: [
      { type: "title", content: "ALMOND COOKIES", x: 4, y: 4, w: 52, h: 7, fontSize: 13, align: "center", fontFamily: "Lato" },
      { type: "description", content: "Best Before: 30 Apr 2026", x: 4, y: 12, w: 52, h: 5, fontSize: 8.5, align: "center" },
      { type: "description", content: "Batch: B-2209", x: 4, y: 18, w: 24, h: 5, fontSize: 8 },
      { type: "qrcode", content: "https://example.com/ingredients/B-2209", x: 42, y: 16, w: 14, h: 14 }
    ]
  },
  {
    id: "thank-you",
    name: "Thank You Label",
    bgColor: "#fffaf5",
    elements: [
      { type: "title", content: "THANK YOU!", x: 4, y: 8, w: 52, h: 8, fontSize: 18, align: "center", fontFamily: "Playfair Display", color: "#7a4b24" },
      { type: "description", content: "for supporting our small business", x: 4, y: 18, w: 52, h: 6, fontSize: 10, align: "center", color: "#7a4b24" },
      { type: "qrcode", content: "https://example.com/review-us", x: 24, y: 26, w: 12, h: 12 }
    ]
  },
  {
    id: "fragile",
    name: "Fragile / Handle With Care",
    bgColor: "#fff9f9",
    elements: [
      { type: "title", content: "FRAGILE", x: 4, y: 4, w: 52, h: 8, fontSize: 20, align: "center", color: "#a00000", fontFamily: "Oswald" },
      { type: "description", content: "HANDLE WITH CARE", x: 4, y: 14, w: 52, h: 6, fontSize: 11, align: "center", color: "#a00000" },
      { type: "description", content: "Do not stack", x: 4, y: 22, w: 52, h: 5, fontSize: 9, align: "center" },
      { type: "barcode", content: "FRG918271009", x: 4, y: 30, w: 52, h: 8 }
    ]
  }
];

const state = {
  size: sizes[1],
  mode: "predefined",
  bgColor: templates[0].bgColor || "#ffffff",
  elements: structuredClone(templates[0].elements),
  selectedId: null,
  history: [],
  redoStack: []
};

let nextItemId = 1;

const el = {
  labelSize: document.getElementById("labelSize"),
  labelBgColor: document.getElementById("labelBgColor"),
  designMode: document.getElementById("designMode"),
  templateSelect: document.getElementById("templateSelect"),
  templateWrap: document.getElementById("templateWrap"),
  applyTemplate: document.getElementById("applyTemplate"),
  toolDelete: document.getElementById("toolDelete"),
  toolBottom: document.getElementById("toolBottom"),
  toolCopy: document.getElementById("toolCopy"),
  toolLock: document.getElementById("toolLock"),
  toolRotate: document.getElementById("toolRotate"),
  toolSelect: document.getElementById("toolSelect"),
  toolUndo: document.getElementById("toolUndo"),
  toolRedo: document.getElementById("toolRedo"),
  newType: document.getElementById("newType"),
  newTextLabel: document.getElementById("newTextLabel"),
  newText: document.getElementById("newText"),
  imageFileWrap: document.getElementById("imageFileWrap"),
  newImageFile: document.getElementById("newImageFile"),
  newX: document.getElementById("newX"),
  newY: document.getElementById("newY"),
  newW: document.getElementById("newW"),
  newH: document.getElementById("newH"),
  newFontSize: document.getElementById("newFontSize"),
  textStyleWrap: document.getElementById("textStyleWrap"),
  newFontFamily: document.getElementById("newFontFamily"),
  newAlign: document.getElementById("newAlign"),
  newColor: document.getElementById("newColor"),
  currencyWrap: document.getElementById("currencyWrap"),
  newCurrency: document.getElementById("newCurrency"),
  addItem: document.getElementById("addItem"),
  elementList: document.getElementById("elementList"),
  previewStage: document.getElementById("previewStage"),
  labelPreview: document.getElementById("labelPreview"),
  sizeInfo: document.getElementById("sizeInfo"),
  dpi: document.getElementById("dpi"),
  exportPng: document.getElementById("exportPng"),
  exportPdf: document.getElementById("exportPdf"),
  quickAddButtons: Array.from(document.querySelectorAll(".quick-add"))
};

function mmToPx(mm) {
  return mm * MM_TO_PX_SCREEN;
}

function pxToMm(px) {
  return px / MM_TO_PX_SCREEN;
}

function mmToPrintPx(mm, dpi) {
  return (mm / 25.4) * dpi;
}

function ptToPrintPx(pt, dpi) {
  return (pt / 72) * dpi;
}

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function generateItemId() {
  const id = `item_${nextItemId}`;
  nextItemId += 1;
  return id;
}

function assignIds(elements) {
  elements.forEach((item) => {
    if (!item.id) item.id = generateItemId();
    const match = /^item_(\d+)$/.exec(item.id);
    if (match) {
      const n = Number(match[1]);
      if (Number.isFinite(n) && n >= nextItemId) nextItemId = n + 1;
    }
  });
}

function getItemIndexById(id) {
  return state.elements.findIndex((item) => item.id === id);
}

function getSelectedItem() {
  return state.elements.find((item) => item.id === state.selectedId) || null;
}

function saveHistorySnapshot() {
  state.history.push(
    JSON.stringify({
      sizeId: state.size.id,
      mode: state.mode,
      bgColor: state.bgColor,
      selectedId: state.selectedId,
      elements: state.elements
    })
  );
  if (state.history.length > 80) state.history.shift();
  state.redoStack = [];
}

function restoreSnapshot(snapshotString) {
  const snap = JSON.parse(snapshotString);
  const size = sizes.find((s) => s.id === snap.sizeId);
  if (size) state.size = size;
  state.mode = snap.mode || "custom";
  state.bgColor = snap.bgColor || "#ffffff";
  state.elements = snap.elements || [];
  assignIds(state.elements);
  state.selectedId = snap.selectedId || (state.elements[0] && state.elements[0].id) || null;
  el.labelBgColor.value = state.bgColor;
  el.designMode.value = state.mode;
  el.templateWrap.style.display = state.mode === "predefined" ? "block" : "none";
  el.labelSize.value = state.size.id;
  fitAllItemsToLabel();
  renderAll();
}

function isPriceType(type) {
  return type === "price" || type === "cutPrice";
}

function isTextType(type) {
  return ["title", "description", "date", "price", "cutPrice"].includes(type);
}

function defaultsByType(type) {
  const map = {
    title: { w: 40, h: 8, fontSize: 14, align: "left", color: "#1f2430", fontFamily: "Roboto" },
    description: { w: 45, h: 10, fontSize: 10, align: "left", color: "#1f2430", fontFamily: "Roboto" },
    date: { w: 30, h: 6, fontSize: 10, align: "left", color: "#1f2430", fontFamily: "Roboto" },
    barcode: { w: 40, h: 12, fontSize: 0 },
    qrcode: { w: 16, h: 16, fontSize: 0 },
    price: { w: 20, h: 8, fontSize: 16, align: "left", color: "#1f2430", fontFamily: "Roboto" },
    cutPrice: { w: 20, h: 7, fontSize: 12, align: "left", color: "#666666", fontFamily: "Roboto" },
    image: { w: 20, h: 20, fontSize: 0 },
    shape: { w: 18, h: 10, color: "#111111" },
    line: { w: 24, h: 2, color: "#111111" }
  };
  return map[type] || { w: 30, h: 8, fontSize: 11, align: "left", color: "#1f2430", fontFamily: "Roboto" };
}

function displayValue(item) {
  if (isPriceType(item.type)) {
    const symbol = item.currency || "$";
    return `${symbol}${item.content || "0"}`;
  }
  return item.content || "";
}

function getItemTextAlign(item) {
  return item.align || defaultsByType(item.type).align || "left";
}

function getItemTextColor(item) {
  if (item.color) return item.color;
  if (item.type === "cutPrice") return "#666666";
  return defaultsByType(item.type).color || "#1f2430";
}

function getItemFontFamily(item) {
  return item.fontFamily || defaultsByType(item.type).fontFamily || "Roboto";
}

function barcodeFallbackCanvas(value, widthPx, heightPx) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(2, Math.round(widthPx));
  canvas.height = Math.max(2, Math.round(heightPx));

  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const text = String(value || "000000000000");
  const bits = [];
  for (const ch of text) {
    const b = ch.charCodeAt(0).toString(2).padStart(8, "0");
    bits.push(...b.split("").map(Number), 0);
  }

  const quiet = 8;
  const usable = canvas.width - quiet * 2;
  const barCount = Math.max(bits.length, 24);
  const barW = Math.max(1, Math.floor(usable / barCount));
  let x = quiet;

  ctx.fillStyle = "#000";
  for (let i = 0; i < barCount; i += 1) {
    const bit = bits[i % bits.length];
    if (bit) {
      ctx.fillRect(x, 0, barW, canvas.height);
    }
    x += barW;
    if (x > canvas.width - quiet) break;
  }

  return canvas;
}

function createBarcodeCanvas(value, widthPx, heightPx) {
  if (window.JsBarcode) {
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(2, Math.round(widthPx));
    canvas.height = Math.max(2, Math.round(heightPx));
    try {
      JsBarcode(canvas, String(value || "000000000000"), {
        format: "CODE128",
        displayValue: false,
        margin: 0,
        width: Math.max(1, Math.round(canvas.width / 90)),
        height: canvas.height
      });
      return canvas;
    } catch {
      return barcodeFallbackCanvas(value, widthPx, heightPx);
    }
  }
  return barcodeFallbackCanvas(value, widthPx, heightPx);
}

function createQrCanvas(value, sizePx) {
  const size = Math.max(24, Math.round(sizePx));
  if (window.QRCode) {
    const holder = document.createElement("div");
    new QRCode(holder, {
      text: String(value || "QR_VALUE"),
      width: size,
      height: size,
      correctLevel: QRCode.CorrectLevel.M
    });
    const cnv = holder.querySelector("canvas");
    if (cnv) return cnv;
    const img = holder.querySelector("img");
    if (img) {
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, size, size);
      ctx.drawImage(img, 0, 0, size, size);
      return canvas;
    }
  }

  const fallback = document.createElement("canvas");
  fallback.width = size;
  fallback.height = size;
  const ctx = fallback.getContext("2d");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, size, size);
  ctx.strokeStyle = "#000";
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, size - 2, size - 2);
  ctx.fillStyle = "#000";
  ctx.fillRect(4, 4, size * 0.22, size * 0.22);
  ctx.fillRect(size * 0.74, 4, size * 0.22, size * 0.22);
  ctx.fillRect(4, size * 0.74, size * 0.22, size * 0.22);
  ctx.font = `${Math.max(8, Math.round(size * 0.12))}px Arial`;
  ctx.fillText("QR", size * 0.42, size * 0.55);
  return fallback;
}

function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function setOptions() {
  el.labelBgColor.value = state.bgColor;

  for (const s of sizes) {
    const option = document.createElement("option");
    option.value = s.id;
    option.textContent = s.name;
    if (s.id === state.size.id) option.selected = true;
    el.labelSize.appendChild(option);
  }

  for (const t of templates) {
    const option = document.createElement("option");
    option.value = t.id;
    option.textContent = t.name;
    el.templateSelect.appendChild(option);
  }

  el.newCurrency.innerHTML = "";
  for (const c of CURRENCIES) {
    const option = document.createElement("option");
    option.value = c.symbol;
    option.textContent = c.name;
    el.newCurrency.appendChild(option);
  }

  el.newFontFamily.innerHTML = "";
  for (const font of GOOGLE_FONTS) {
    const option = document.createElement("option");
    option.value = font;
    option.textContent = font;
    option.style.fontFamily = `"${font}", sans-serif`;
    el.newFontFamily.appendChild(option);
  }
}

function updateAddFormByType() {
  const type = el.newType.value;
  const defaults = defaultsByType(type);

  if (!el.newW.dataset.touched) el.newW.value = defaults.w;
  if (!el.newH.dataset.touched) el.newH.value = defaults.h;
  if (!el.newFontSize.dataset.touched) el.newFontSize.value = defaults.fontSize || 11;

  el.currencyWrap.classList.toggle("hidden", !isPriceType(type));
  el.imageFileWrap.classList.toggle("hidden", type !== "image");
  el.textStyleWrap.classList.toggle("hidden", !(isTextType(type) || type === "shape" || type === "line"));
  el.newFontFamily.value = defaults.fontFamily || "Roboto";
  el.newAlign.value = defaults.align || "left";
  el.newColor.value = defaults.color || "#1f2430";

  const textLabelByType = {
    date: "Date text",
    barcode: "Barcode value",
    qrcode: "QR value",
    image: "Image URL (optional)",
    price: "Price value",
    cutPrice: "Cut out price value",
    shape: "Shape label (optional)",
    line: "Line label (optional)"
  };

  const placeholderByType = {
    date: "e.g. 08 Mar 2026",
    barcode: "e.g. 890123456789",
    qrcode: "e.g. https://example.com/order/123",
    image: "https://example.com/product.png",
    price: "e.g. 200",
    cutPrice: "e.g. 299",
    shape: "optional",
    line: "optional"
  };

  el.newTextLabel.textContent = textLabelByType[type] || "Text";
  el.newText.placeholder = placeholderByType[type] || "Enter text";
}

function setPreviewItemStyles(node, item) {
  node.style.left = `${mmToPx(item.x) * currentScale}px`;
  node.style.top = `${mmToPx(item.y) * currentScale}px`;
  node.style.width = `${mmToPx(item.w) * currentScale}px`;
  node.style.height = `${mmToPx(item.h) * currentScale}px`;
}

function fitItemToLabel(item) {
  item.w = clamp(item.w, 1, state.size.widthMm);
  item.h = clamp(item.h, 1, state.size.heightMm);
  item.x = clamp(item.x, 0, Math.max(0, state.size.widthMm - item.w));
  item.y = clamp(item.y, 0, Math.max(0, state.size.heightMm - item.h));
}

function fitAllItemsToLabel() {
  state.elements.forEach((item) => fitItemToLabel(item));
}

function redrawGraphicNode(node, item) {
  if (item.type !== "barcode" && item.type !== "qrcode") return;

  const oldCanvas = node.querySelector("canvas");
  const handle = node.querySelector(".resize-handle");
  const widthPx = Math.max(2, mmToPx(item.w) * currentScale);
  const heightPx = Math.max(2, mmToPx(item.h) * currentScale);

  let nextCanvas = null;
  if (item.type === "barcode") {
    nextCanvas = createBarcodeCanvas(item.content, widthPx, heightPx);
  } else if (item.type === "qrcode") {
    nextCanvas = createQrCanvas(item.content, Math.min(widthPx, heightPx));
  }

  if (!nextCanvas) return;
  if (oldCanvas) {
    oldCanvas.replaceWith(nextCanvas);
  } else if (handle) {
    node.insertBefore(nextCanvas, handle);
  } else {
    node.appendChild(nextCanvas);
  }
}

function createItemDiv(item, index) {
  const node = document.createElement("div");
  node.className = `item ${item.type}`;
  node.dataset.index = String(index);
  if (item.id === state.selectedId) node.classList.add("selected");
  if (item.locked) node.classList.add("locked");
  setPreviewItemStyles(node, item);
  node.style.transform = `rotate(${item.rotation || 0}deg)`;

  if (item.type === "barcode") {
    const canvas = createBarcodeCanvas(item.content, mmToPx(item.w) * currentScale, mmToPx(item.h) * currentScale);
    node.appendChild(canvas);
  } else if (item.type === "qrcode") {
    const canvas = createQrCanvas(item.content, Math.min(mmToPx(item.w), mmToPx(item.h)) * currentScale);
    node.appendChild(canvas);
  } else if (item.type === "image") {
    if (item.content) {
      const image = document.createElement("img");
      image.src = item.content;
      image.alt = "Label image";
      node.appendChild(image);
    } else {
      node.textContent = "No image";
      node.style.fontSize = `${10 * currentScale}px`;
    }
  } else if (item.type === "shape") {
    node.style.border = `1px solid ${item.color || "#111111"}`;
    node.style.background = "transparent";
  } else if (item.type === "line") {
    node.style.borderTop = `2px solid ${item.color || "#111111"}`;
    node.style.height = `${Math.max(1, mmToPx(item.h) * currentScale)}px`;
  } else {
    const sizePt = item.fontSize || defaultsByType(item.type).fontSize || 11;
    const px = (sizePt * 96) / 72;
    node.style.fontSize = `${Math.max(6, px * currentScale)}px`;
    node.style.lineHeight = "1.2";
    node.style.fontWeight = item.type === "title" || item.type === "price" ? "700" : "400";
    node.style.fontFamily = `"${getItemFontFamily(item)}", sans-serif`;
    node.style.textAlign = getItemTextAlign(item);
    node.style.color = getItemTextColor(item);
    node.textContent = displayValue(item);
  }

  node.addEventListener("click", (event) => {
    event.stopPropagation();
    state.selectedId = item.id;
    renderAll();
  });

  if (!isTextType(item.type) && item.type !== "line" && !item.locked) {
    const handle = document.createElement("div");
    handle.className = "resize-handle";
    node.appendChild(handle);
    attachResize(handle, node, item);
  }

  attachDrag(node, item, index);
  return node;
}

function renderPreview() {
  const widthPx = mmToPx(state.size.widthMm);
  const heightPx = mmToPx(state.size.heightMm);

  const stageWidth = Math.max(120, el.previewStage.clientWidth - 60);
  const stageHeight = Math.max(120, el.previewStage.clientHeight - 60);
  currentScale = Math.min(stageWidth / widthPx, stageHeight / heightPx, 2.2);
  currentScale = clamp(currentScale, 0.2, 2.2);

  el.labelPreview.style.width = `${widthPx * currentScale}px`;
  el.labelPreview.style.height = `${heightPx * currentScale}px`;
  el.labelPreview.style.backgroundColor = state.bgColor || "#ffffff";
  el.labelPreview.innerHTML = "";

  state.elements.forEach((item, index) => {
    el.labelPreview.appendChild(createItemDiv(item, index));
  });

  el.sizeInfo.textContent = `${state.size.widthMm}mm x ${state.size.heightMm}mm`;
}

function createNumberInput(labelText, value, onChange, options = {}) {
  const wrap = document.createElement("div");
  const label = document.createElement("label");
  label.textContent = labelText;
  const input = document.createElement("input");
  input.type = "number";
  input.step = options.step || "0.5";
  if (options.min !== undefined) input.min = String(options.min);
  if (options.max !== undefined) input.max = String(options.max);
  input.value = String(value);
  input.addEventListener("input", onChange);
  wrap.append(label, input);
  return wrap;
}

function createContentEditor(item) {
  const stack = document.createElement("div");
  stack.className = "editor-stack";

  if (item.type === "image") {
    const urlLabel = document.createElement("label");
    urlLabel.textContent = "Image URL";
    const urlInput = document.createElement("input");
    urlInput.value = item.content || "";
    urlInput.placeholder = "https://example.com/image.png";
    urlInput.addEventListener("input", (e) => {
      item.content = e.target.value;
      renderPreview();
    });

    const fileLabel = document.createElement("label");
    fileLabel.textContent = "Replace with upload";
    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = "image/*";
    fileInput.addEventListener("change", async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      item.content = await readFileAsDataURL(file);
      renderPreview();
    });

    stack.append(urlLabel, urlInput, fileLabel, fileInput);
    return stack;
  }

  const contentLabel = document.createElement("label");
  contentLabel.textContent = item.type === "qrcode" ? "QR value" : item.type === "barcode" ? "Barcode value" : "Content";
  const contentInput = document.createElement("input");
  contentInput.value = item.content || "";
  contentInput.placeholder = "Enter value";
  contentInput.addEventListener("input", (e) => {
    item.content = e.target.value;
    renderPreview();
  });
  stack.append(contentLabel, contentInput);

  if (isPriceType(item.type)) {
    const currencyLabel = document.createElement("label");
    currencyLabel.textContent = "Currency";
    const currencySelect = document.createElement("select");
    for (const c of CURRENCIES) {
      const option = document.createElement("option");
      option.value = c.symbol;
      option.textContent = c.name;
      if ((item.currency || "$") === c.symbol) option.selected = true;
      currencySelect.appendChild(option);
    }
    currencySelect.addEventListener("change", (e) => {
      item.currency = e.target.value;
      renderPreview();
    });
    stack.append(currencyLabel, currencySelect);
  }

  if (item.type === "shape" || item.type === "line") {
    const colorLabel = document.createElement("label");
    colorLabel.textContent = "Color";
    const colorInput = document.createElement("input");
    colorInput.type = "color";
    colorInput.value = item.color || "#111111";
    colorInput.addEventListener("input", (e) => {
      item.color = e.target.value;
      renderPreview();
    });
    stack.append(colorLabel, colorInput);
  }

  if (isTextType(item.type)) {
    const fontFamilyLabel = document.createElement("label");
    fontFamilyLabel.textContent = "Font";
    const fontFamilySelect = document.createElement("select");
    for (const font of GOOGLE_FONTS) {
      const option = document.createElement("option");
      option.value = font;
      option.textContent = font;
      option.style.fontFamily = `"${font}", sans-serif`;
      if (getItemFontFamily(item) === font) option.selected = true;
      fontFamilySelect.appendChild(option);
    }
    fontFamilySelect.addEventListener("change", (e) => {
      item.fontFamily = e.target.value;
      renderPreview();
    });

    const fontLabel = document.createElement("label");
    fontLabel.textContent = "Text Size (pt)";
    const fontInput = document.createElement("input");
    fontInput.type = "number";
    fontInput.step = "0.5";
    fontInput.min = "4";
    fontInput.max = "96";
    fontInput.value = String(item.fontSize || defaultsByType(item.type).fontSize || 11);
    fontInput.addEventListener("input", (e) => {
      const v = Number(e.target.value);
      if (Number.isNaN(v)) return;
      item.fontSize = clamp(v, 4, 96);
      renderPreview();
    });
    const alignLabel = document.createElement("label");
    alignLabel.textContent = "Text Alignment";
    const alignSelect = document.createElement("select");
    ["left", "center", "right"].forEach((val) => {
      const option = document.createElement("option");
      option.value = val;
      option.textContent = val[0].toUpperCase() + val.slice(1);
      if (getItemTextAlign(item) === val) option.selected = true;
      alignSelect.appendChild(option);
    });
    alignSelect.addEventListener("change", (e) => {
      item.align = e.target.value;
      renderPreview();
    });

    const colorLabel = document.createElement("label");
    colorLabel.textContent = "Text Color";
    const colorInput = document.createElement("input");
    colorInput.type = "color";
    colorInput.value = getItemTextColor(item);
    colorInput.addEventListener("input", (e) => {
      item.color = e.target.value;
      renderPreview();
    });

    stack.append(fontFamilyLabel, fontFamilySelect, fontLabel, fontInput, alignLabel, alignSelect, colorLabel, colorInput);
  }

  return stack;
}

function elementEditorRow(item, index) {
  const row = document.createElement("div");
  row.className = "element-editor";

  const header = document.createElement("div");
  header.className = "element-head";
  header.innerHTML = `<strong>${index + 1}. ${item.type}${item.locked ? " (locked)" : ""}</strong>`;

  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "remove-btn";
  remove.textContent = "Remove";
  remove.addEventListener("click", () => {
    saveHistorySnapshot();
    state.elements.splice(index, 1);
    if (item.id === state.selectedId) {
      state.selectedId = state.elements[0] ? state.elements[0].id : null;
    }
    renderAll();
  });
  header.appendChild(remove);

  const posGrid = document.createElement("div");
  posGrid.className = "grid4";

  const maxX = Math.max(0, state.size.widthMm - item.w);
  const maxY = Math.max(0, state.size.heightMm - item.h);

  posGrid.append(
    createNumberInput("x", item.x, (e) => {
      const v = Number(e.target.value);
      if (Number.isNaN(v)) return;
      item.x = clamp(v, 0, maxX);
      renderPreview();
    }),
    createNumberInput("y", item.y, (e) => {
      const v = Number(e.target.value);
      if (Number.isNaN(v)) return;
      item.y = clamp(v, 0, maxY);
      renderPreview();
    }),
    createNumberInput("w", item.w, (e) => {
      const v = Number(e.target.value);
      if (Number.isNaN(v)) return;
      item.w = clamp(v, 1, state.size.widthMm);
      item.x = clamp(item.x, 0, Math.max(0, state.size.widthMm - item.w));
      renderAll();
    }),
    createNumberInput("h", item.h, (e) => {
      const v = Number(e.target.value);
      if (Number.isNaN(v)) return;
      item.h = clamp(v, 1, state.size.heightMm);
      item.y = clamp(item.y, 0, Math.max(0, state.size.heightMm - item.h));
      renderAll();
    })
  );

  row.append(header, createContentEditor(item), posGrid);
  return row;
}

function renderEditor() {
  el.elementList.innerHTML = "";
  state.elements.forEach((item, idx) => {
    el.elementList.appendChild(elementEditorRow(item, idx));
  });
}

function renderAll() {
  renderEditor();
  renderPreview();
}

function attachDrag(node, item) {
  node.addEventListener("pointerdown", (event) => {
    if (item.locked) return;
    if (event.button !== 0) return;
    event.preventDefault();
    state.selectedId = item.id;

    const rect = el.labelPreview.getBoundingClientRect();
    const startX = (event.clientX - rect.left) / currentScale;
    const startY = (event.clientY - rect.top) / currentScale;
    const offsetX = startX - mmToPx(item.x);
    const offsetY = startY - mmToPx(item.y);

    function onMove(moveEvent) {
      const mx = (moveEvent.clientX - rect.left) / currentScale;
      const my = (moveEvent.clientY - rect.top) / currentScale;
      const nextXPx = mx - offsetX;
      const nextYPx = my - offsetY;

      const nextX = clamp(pxToMm(nextXPx), 0, Math.max(0, state.size.widthMm - item.w));
      const nextY = clamp(pxToMm(nextYPx), 0, Math.max(0, state.size.heightMm - item.h));

      item.x = nextX;
      item.y = nextY;
      setPreviewItemStyles(node, item);
    }

    function onUp() {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      saveHistorySnapshot();
      renderEditor();
    }

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  });
}

function attachResize(handle, node, item) {
  handle.addEventListener("pointerdown", (event) => {
    if (item.locked) return;
    if (event.button !== 0) return;
    event.preventDefault();
    event.stopPropagation();

    const startW = item.w;
    const startH = item.h;
    const startX = event.clientX;
    const startY = event.clientY;

    function onMove(moveEvent) {
      const dxPx = (moveEvent.clientX - startX) / currentScale;
      const dyPx = (moveEvent.clientY - startY) / currentScale;
      const dxMm = pxToMm(dxPx);
      const dyMm = pxToMm(dyPx);

      let nextW = startW + dxMm;
      let nextH = startH + dyMm;

      if (item.type === "qrcode") {
        const sq = Math.max(nextW, nextH);
        nextW = sq;
        nextH = sq;
      }

      item.w = clamp(nextW, 3, state.size.widthMm - item.x);
      item.h = clamp(nextH, 3, state.size.heightMm - item.y);

      setPreviewItemStyles(node, item);
      redrawGraphicNode(node, item);
    }

    function onUp() {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      fitItemToLabel(item);
      saveHistorySnapshot();
      renderAll();
    }

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  });
}

function applyTemplate() {
  saveHistorySnapshot();
  const id = el.templateSelect.value;
  const selected = templates.find((t) => t.id === id);
  if (!selected) return;
  state.bgColor = selected.bgColor || "#ffffff";
  el.labelBgColor.value = state.bgColor;
  state.elements = structuredClone(selected.elements);
  assignIds(state.elements);
  state.selectedId = state.elements[0] ? state.elements[0].id : null;
  fitAllItemsToLabel();
  renderAll();
}

async function addItem() {
  saveHistorySnapshot();
  const type = el.newType.value;
  const defaults = defaultsByType(type);

  let content = el.newText.value.trim();
  if (type === "date" && !content) content = new Date().toLocaleDateString();
  if (type === "qrcode" && !content) content = "QR_VALUE";
  if (type === "barcode" && !content) content = "890123456789";
  if (isPriceType(type) && !content) content = "0";
  if (!content && type !== "image") content = type.toUpperCase();

  if (type === "image") {
    const file = el.newImageFile.files && el.newImageFile.files[0];
    if (file) {
      content = await readFileAsDataURL(file);
    }
  }

  const item = {
    id: generateItemId(),
    type,
    content,
    x: clamp(Number(el.newX.value) || 0, 0, state.size.widthMm),
    y: clamp(Number(el.newY.value) || 0, 0, state.size.heightMm),
    w: clamp(Number(el.newW.value) || defaults.w, 1, state.size.widthMm),
    h: clamp(Number(el.newH.value) || defaults.h, 1, state.size.heightMm)
  };

  if (isTextType(type)) {
    item.fontSize = clamp(Number(el.newFontSize.value) || defaults.fontSize, 4, 96);
    item.fontFamily = el.newFontFamily.value || defaults.fontFamily || "Roboto";
    item.align = el.newAlign.value || defaults.align || "left";
    item.color = el.newColor.value || defaults.color || "#1f2430";
  }

  if (isPriceType(type)) {
    item.currency = el.newCurrency.value || "$";
  }
  if (type === "shape" || type === "line") {
    item.color = el.newColor.value || "#111111";
  }

  item.x = clamp(item.x, 0, Math.max(0, state.size.widthMm - item.w));
  item.y = clamp(item.y, 0, Math.max(0, state.size.heightMm - item.h));

  state.elements.push(item);
  state.selectedId = item.id;

  if (type === "image") {
    el.newImageFile.value = "";
  }

  renderAll();
}

el.newW.addEventListener("input", () => {
  el.newW.dataset.touched = "1";
});
el.newH.addEventListener("input", () => {
  el.newH.dataset.touched = "1";
});
el.newFontSize.addEventListener("input", () => {
  el.newFontSize.dataset.touched = "1";
});

el.newType.addEventListener("change", updateAddFormByType);
el.applyTemplate.addEventListener("click", applyTemplate);
el.addItem.addEventListener("click", addItem);
el.labelBgColor.addEventListener("input", (e) => {
  saveHistorySnapshot();
  state.bgColor = e.target.value || "#ffffff";
  renderPreview();
});

el.labelSize.addEventListener("change", (e) => {
  saveHistorySnapshot();
  const selected = sizes.find((s) => s.id === e.target.value);
  if (!selected) return;
  state.size = selected;
  fitAllItemsToLabel();
  renderAll();
});

el.designMode.addEventListener("change", (e) => {
  saveHistorySnapshot();
  state.mode = e.target.value;
  const showTemplates = state.mode === "predefined";
  el.templateWrap.style.display = showTemplates ? "block" : "none";
  if (!showTemplates) {
    state.elements = [];
    state.selectedId = null;
  }
  renderAll();
});

window.addEventListener("resize", renderPreview);

el.labelPreview.addEventListener("click", () => {
  state.selectedId = null;
  renderAll();
});

function selectNextItem() {
  if (!state.elements.length) {
    state.selectedId = null;
    renderAll();
    return;
  }
  const currentIndex = getItemIndexById(state.selectedId);
  const nextIndex = currentIndex < 0 ? 0 : (currentIndex + 1) % state.elements.length;
  state.selectedId = state.elements[nextIndex].id;
  renderAll();
}

function quickAdd(type, preset = "") {
  el.newType.value = type;
  updateAddFormByType();
  el.newText.value = preset;
  addItem();
}

el.toolDelete.addEventListener("click", () => {
  const idx = getItemIndexById(state.selectedId);
  if (idx < 0) return;
  saveHistorySnapshot();
  state.elements.splice(idx, 1);
  state.selectedId = state.elements[0] ? state.elements[0].id : null;
  renderAll();
});

el.toolBottom.addEventListener("click", () => {
  const idx = getItemIndexById(state.selectedId);
  if (idx < 0) return;
  saveHistorySnapshot();
  const [item] = state.elements.splice(idx, 1);
  state.elements.unshift(item);
  renderAll();
});

el.toolCopy.addEventListener("click", () => {
  const selected = getSelectedItem();
  if (!selected) return;
  saveHistorySnapshot();
  const copy = structuredClone(selected);
  copy.id = generateItemId();
  copy.x = clamp(copy.x + 2, 0, Math.max(0, state.size.widthMm - copy.w));
  copy.y = clamp(copy.y + 2, 0, Math.max(0, state.size.heightMm - copy.h));
  copy.locked = false;
  state.elements.push(copy);
  state.selectedId = copy.id;
  renderAll();
});

el.toolLock.addEventListener("click", () => {
  const selected = getSelectedItem();
  if (!selected) return;
  saveHistorySnapshot();
  selected.locked = !selected.locked;
  renderAll();
});

el.toolRotate.addEventListener("click", () => {
  const selected = getSelectedItem();
  if (!selected) return;
  saveHistorySnapshot();
  selected.rotation = ((selected.rotation || 0) + 15) % 360;
  renderAll();
});

el.toolSelect.addEventListener("click", selectNextItem);

el.toolUndo.addEventListener("click", () => {
  if (!state.history.length) return;
  state.redoStack.push(
    JSON.stringify({
      sizeId: state.size.id,
      mode: state.mode,
      bgColor: state.bgColor,
      selectedId: state.selectedId,
      elements: state.elements
    })
  );
  const prev = state.history.pop();
  restoreSnapshot(prev);
});

el.toolRedo.addEventListener("click", () => {
  if (!state.redoStack.length) return;
  state.history.push(
    JSON.stringify({
      sizeId: state.size.id,
      mode: state.mode,
      bgColor: state.bgColor,
      selectedId: state.selectedId,
      elements: state.elements
    })
  );
  const next = state.redoStack.pop();
  restoreSnapshot(next);
});

el.quickAddButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.quick;
    if (key === "text") return quickAdd("title", "Sample Text");
    if (key === "sheet") return quickAdd("description", "Sheet Name");
    if (key === "image") return quickAdd("image", "");
    if (key === "sticker") return quickAdd("title", "SALE");
    if (key === "date") return quickAdd("date", new Date().toLocaleDateString());
    if (key === "barcode") return quickAdd("barcode", "890123456789");
    if (key === "qrcode") return quickAdd("qrcode", "SCAN_ME");
    if (key === "shape") return quickAdd("shape", "");
    if (key === "line") return quickAdd("line", "");
    if (key === "scan") return quickAdd("qrcode", "SCAN_RESULT");
  });
});

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

async function renderPrintCanvas(dpi) {
  const canvas = document.createElement("canvas");
  const widthPx = Math.round(mmToPrintPx(state.size.widthMm, dpi));
  const heightPx = Math.round(mmToPrintPx(state.size.heightMm, dpi));
  canvas.width = widthPx;
  canvas.height = heightPx;

  const ctx = canvas.getContext("2d");
  ctx.fillStyle = state.bgColor || "#ffffff";
  ctx.fillRect(0, 0, widthPx, heightPx);

  for (const item of state.elements) {
    const x = mmToPrintPx(item.x, dpi);
    const y = mmToPrintPx(item.y, dpi);
    const w = mmToPrintPx(item.w, dpi);
    const h = mmToPrintPx(item.h, dpi);
    const cx = x + w / 2;
    const cy = y + h / 2;
    const rotationRad = ((item.rotation || 0) * Math.PI) / 180;
    const localX = -w / 2;
    const localY = -h / 2;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rotationRad);

    if (item.type === "barcode") {
      const bc = createBarcodeCanvas(item.content, w, h);
      ctx.drawImage(bc, localX, localY, w, h);
      ctx.restore();
      continue;
    }

    if (item.type === "qrcode") {
      const qr = createQrCanvas(item.content, Math.min(w, h));
      ctx.drawImage(qr, localX, localY, w, h);
      ctx.restore();
      continue;
    }

    if (item.type === "image") {
      if (!item.content) {
        ctx.restore();
        continue;
      }
      try {
        const img = await loadImage(item.content);
        ctx.drawImage(img, localX, localY, w, h);
      } catch {
        ctx.strokeStyle = "#000";
        ctx.strokeRect(localX, localY, w, h);
      }
      ctx.restore();
      continue;
    }

    if (item.type === "shape") {
      ctx.strokeStyle = item.color || "#111111";
      ctx.lineWidth = Math.max(1, w * 0.01);
      ctx.strokeRect(localX, localY, w, h);
      ctx.restore();
      continue;
    }

    if (item.type === "line") {
      ctx.strokeStyle = item.color || "#111111";
      ctx.lineWidth = Math.max(1, h * 0.35);
      ctx.beginPath();
      ctx.moveTo(localX, 0);
      ctx.lineTo(localX + w, 0);
      ctx.stroke();
      ctx.restore();
      continue;
    }

    const text = displayValue(item);
    const fontPt = item.fontSize || defaultsByType(item.type).fontSize || 11;
    const fontPx = Math.max(8, ptToPrintPx(fontPt, dpi));
    const fontFamily = getItemFontFamily(item).replace(/"/g, "");
    ctx.font = `${item.type === "title" || item.type === "price" ? "700" : "400"} ${fontPx}px "${fontFamily}", sans-serif`;
    ctx.fillStyle = getItemTextColor(item);
    ctx.textAlign = getItemTextAlign(item);

    const lines = String(text).split("\n");
    const lineHeight = fontPx * 1.2;
    lines.forEach((line, idx) => {
      const yLine = localY + fontPx + idx * lineHeight;
      let drawX = localX;
      if (ctx.textAlign === "center") drawX = localX + w / 2;
      if (ctx.textAlign === "right") drawX = localX + w;
      ctx.fillText(line, drawX, yLine);
      if (item.type === "cutPrice") {
        const m = ctx.measureText(line).width;
        const strikeY = yLine - fontPx * 0.35;
        let strikeStartX = localX;
        if (ctx.textAlign === "center") strikeStartX = localX + (w - m) / 2;
        if (ctx.textAlign === "right") strikeStartX = localX + (w - m);
        ctx.beginPath();
        ctx.moveTo(strikeStartX, strikeY);
        ctx.lineTo(strikeStartX + m, strikeY);
        ctx.lineWidth = Math.max(1, fontPx * 0.06);
        ctx.strokeStyle = getItemTextColor(item);
        ctx.stroke();
      }
    });
    ctx.restore();
  }

  return canvas;
}

el.exportPng.addEventListener("click", async () => {
  const dpi = clamp(Number(el.dpi.value) || 300, 72, 600);
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }
  const canvas = await renderPrintCanvas(dpi);
  const url = canvas.toDataURL("image/png");

  const a = document.createElement("a");
  a.href = url;
  a.download = `label_${state.size.widthMm}x${state.size.heightMm}_${dpi}dpi.png`;
  a.click();
});

el.exportPdf.addEventListener("click", async () => {
  const dpi = clamp(Number(el.dpi.value) || 300, 72, 600);
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }
  const canvas = await renderPrintCanvas(dpi);
  const dataUrl = canvas.toDataURL("image/png");

  if (!window.jspdf || !window.jspdf.jsPDF) {
    alert("PDF library is not loaded. Please check internet connection.");
    return;
  }

  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF({
    orientation: state.size.widthMm >= state.size.heightMm ? "landscape" : "portrait",
    unit: "mm",
    format: [state.size.widthMm, state.size.heightMm]
  });

  pdf.addImage(dataUrl, "PNG", 0, 0, state.size.widthMm, state.size.heightMm);
  pdf.save(`label_${state.size.widthMm}x${state.size.heightMm}.pdf`);
});

setOptions();
assignIds(state.elements);
state.selectedId = state.elements[0] ? state.elements[0].id : null;
updateAddFormByType();
renderAll();
