// tebhos Tema & Duvar Kağıdı Özelleştirici
const STORAGE_KEY = "tebhos_theme_settings_v1";
const DB_NAME = "tebhos_wallpapers_db";
const DB_STORE = "wallpapers";

const PRESET_THEMES = [
  {
    id: "midnight",
    name: "Gece Mavisi",
    bg: "#0b1120",
    surface: "#111827",
    text: "#f8fafc",
    accent: "#3b82f6",
    cardOpacity: 82,
    glassBlur: 14,
  },
  {
    id: "cyberpunk",
    name: "Siber Mor",
    bg: "#120824",
    surface: "#1e1038",
    text: "#f5f3ff",
    accent: "#c026d3",
    cardOpacity: 78,
    glassBlur: 16,
  },
  {
    id: "emerald",
    name: "Zümrüt",
    bg: "#061a14",
    surface: "#0b2920",
    text: "#ecfdf5",
    accent: "#10b981",
    cardOpacity: 82,
    glassBlur: 14,
  },
  {
    id: "sunset",
    name: "Gün Batımı",
    bg: "#1c0f13",
    surface: "#2b161d",
    text: "#fff1f2",
    accent: "#f97316",
    cardOpacity: 80,
    glassBlur: 14,
  },
  {
    id: "obsidian",
    name: "Obsidyen",
    bg: "#050505",
    surface: "#121212",
    text: "#fafafa",
    accent: "#eab308",
    cardOpacity: 88,
    glassBlur: 12,
  },
  {
    id: "light",
    name: "Açık Minimal",
    bg: "#e2e8f0",
    surface: "#ffffff",
    text: "#0f172a",
    accent: "#2563eb",
    cardOpacity: 86,
    glassBlur: 16,
  },
];

// Çevrimdışı çalışan hazır gradyan duvar kağıtları
const BUILTIN_WALLPAPERS = [
  {
    id: "builtin-aurora",
    name: "Aurora",
    src: "radial-gradient(circle at 20% 20%, #3b82f6 0%, transparent 45%), radial-gradient(circle at 80% 30%, #8b5cf6 0%, transparent 50%), radial-gradient(circle at 50% 85%, #06b6d4 0%, #090d16 70%)",
    isCssGradient: true,
  },
  {
    id: "builtin-neon",
    name: "Neon Gece",
    src: "radial-gradient(circle at 15% 80%, #ec4899 0%, transparent 45%), radial-gradient(circle at 85% 20%, #6366f1 0%, #0f0720 70%)",
    isCssGradient: true,
  },
  {
    id: "builtin-forest",
    name: "Derin Orman",
    src: "radial-gradient(circle at 30% 25%, #10b981 0%, transparent 50%), radial-gradient(circle at 75% 75%, #0f766e 0%, #04120e 75%)",
    isCssGradient: true,
  },
  {
    id: "builtin-ember",
    name: "Kızıl Kor",
    src: "radial-gradient(circle at 70% 25%, #f97316 0%, transparent 45%), radial-gradient(circle at 25% 75%, #dc2626 0%, #14080a 75%)",
    isCssGradient: true,
  },
];

const DEFAULT_STATE = {
  themeId: "midnight",
  themeName: "Gece Mavisi",
  bg: "#0b1120",
  surface: "#111827",
  text: "#f8fafc",
  accent: "#3b82f6",
  cardOpacity: 82,
  glassBlur: 14,
  wallpaperId: "builtin-aurora",
  wallpaperUrl: "",
  wpOpacity: 100,
  wpBlur: 0,
  wpDim: 30,
  wpFit: "cover",
};

let state = loadSettings();
let customWallpapers = [];

// DOM Elemanları
const el = {
  wallpaperLayer: document.getElementById("wallpaper-layer"),
  wallpaperOverlay: document.getElementById("wallpaper-overlay"),
  presetThemes: document.getElementById("preset-themes"),
  activeThemeBadge: document.getElementById("active-theme-badge"),
  previewThemeName: document.getElementById("preview-theme-name"),
  previewWpStatus: document.getElementById("preview-wp-status"),
  previewGlassStatus: document.getElementById("preview-glass-status"),

  colorAccent: document.getElementById("color-accent"),
  colorBg: document.getElementById("color-bg"),
  colorSurface: document.getElementById("color-surface"),
  colorText: document.getElementById("color-text"),
  hexAccent: document.getElementById("hex-accent"),
  hexBg: document.getElementById("hex-bg"),
  hexSurface: document.getElementById("hex-surface"),
  hexText: document.getElementById("hex-text"),

  rangeCardOpacity: document.getElementById("range-card-opacity"),
  valCardOpacity: document.getElementById("val-card-opacity"),
  rangeGlassBlur: document.getElementById("range-glass-blur"),
  valGlassBlur: document.getElementById("val-glass-blur"),

  dropzone: document.getElementById("dropzone"),
  inputWallpaperFile: document.getElementById("input-wallpaper-file"),
  formWallpaperUrl: document.getElementById("form-wallpaper-url"),
  inputWallpaperUrl: document.getElementById("input-wallpaper-url"),
  btnClearWallpaper: document.getElementById("btn-clear-wallpaper"),

  rangeWpOpacity: document.getElementById("range-wp-opacity"),
  valWpOpacity: document.getElementById("val-wp-opacity"),
  rangeWpBlur: document.getElementById("range-wp-blur"),
  valWpBlur: document.getElementById("val-wp-blur"),
  rangeWpDim: document.getElementById("range-wp-dim"),
  valWpDim: document.getElementById("val-wp-dim"),
  selectWpFit: document.getElementById("select-wp-fit"),

  wallpaperGallery: document.getElementById("wallpaper-gallery"),
  btnExport: document.getElementById("btn-export"),
  inputImport: document.getElementById("input-import"),
  btnReset: document.getElementById("btn-reset"),
  toast: document.getElementById("toast"),
};

// Yardımcılar
function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  const num = parseInt(clean, 16);
  return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
}

function isLightColor(hex) {
  const clean = hex.replace("#", "");
  const num = parseInt(clean, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.6;
}

function showToast(message) {
  el.toast.textContent = message;
  el.toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => el.toast.classList.remove("show"), 2600);
}

function loadSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...DEFAULT_STATE, ...JSON.parse(raw) } : { ...DEFAULT_STATE };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

function saveSettings() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// IndexedDB: Büyük duvar kağıdı dosyalarını yerel saklamak için
function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(DB_STORE)) {
        db.createObjectStore(DB_STORE, { keyPath: "id" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function getAllSavedWallpapers() {
  try {
    const db = await openDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(DB_STORE, "readonly");
      const req = tx.objectStore(DB_STORE).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

async function saveWallpaperToDB(item) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(DB_STORE, "readwrite");
    tx.objectStore(DB_STORE).put(item);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function deleteWallpaperFromDB(id) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(DB_STORE, "readwrite");
    tx.objectStore(DB_STORE).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

// Tema ve Duvar Kağıdı Uygulama
function applyTheme() {
  const root = document.documentElement;
  root.style.setProperty("--bg-color", state.bg);
  root.style.setProperty("--surface-color", state.surface);
  root.style.setProperty("--surface-rgb", hexToRgb(state.surface));
  root.style.setProperty("--text-primary", state.text);
  root.style.setProperty(
    "--text-secondary",
    isLightColor(state.surface) ? "#475569" : "#94a3b8"
  );
  root.style.setProperty(
    "--border-color",
    isLightColor(state.surface)
      ? "rgba(15, 23, 42, 0.14)"
      : "rgba(255, 255, 255, 0.12)"
  );
  root.style.setProperty("--accent", state.accent);
  root.style.setProperty("--card-opacity", (state.cardOpacity / 100).toFixed(2));
  root.style.setProperty("--glass-blur", `${state.glassBlur}px`);

  // Kontrolleri senkronize et
  el.colorAccent.value = state.accent;
  el.colorBg.value = state.bg;
  el.colorSurface.value = state.surface;
  el.colorText.value = state.text;
  el.hexAccent.textContent = state.accent;
  el.hexBg.textContent = state.bg;
  el.hexSurface.textContent = state.surface;
  el.hexText.textContent = state.text;

  el.rangeCardOpacity.value = state.cardOpacity;
  el.valCardOpacity.textContent = `${state.cardOpacity}%`;
  el.rangeGlassBlur.value = state.glassBlur;
  el.valGlassBlur.textContent = `${state.glassBlur}px`;

  el.activeThemeBadge.textContent = state.themeName;
  el.previewThemeName.textContent = state.themeName;
  el.previewGlassStatus.textContent = `${state.glassBlur}px`;

  renderPresetThemes();
}

function applyWallpaper() {
  const all = [...BUILTIN_WALLPAPERS, ...customWallpapers];
  const found = all.find((w) => w.id === state.wallpaperId);

  if (state.wallpaperUrl) {
    el.wallpaperLayer.style.backgroundImage = `url("${state.wallpaperUrl}")`;
    el.previewWpStatus.textContent = "Özel URL";
  } else if (found) {
    el.wallpaperLayer.style.backgroundImage = found.isCssGradient
      ? found.src
      : `url("${found.src}")`;
    el.previewWpStatus.textContent = found.name || "Özel Görsel";
  } else {
    el.wallpaperLayer.style.backgroundImage = "none";
    el.previewWpStatus.textContent = "Yok";
  }

  if (state.wpFit === "repeat") {
    el.wallpaperLayer.style.backgroundSize = "auto";
    el.wallpaperLayer.style.backgroundRepeat = "repeat";
  } else {
    el.wallpaperLayer.style.backgroundSize = state.wpFit;
    el.wallpaperLayer.style.backgroundRepeat = "no-repeat";
  }

  el.wallpaperLayer.style.opacity = (state.wpOpacity / 100).toFixed(2);
  el.wallpaperLayer.style.filter = `blur(${state.wpBlur}px)`;
  el.wallpaperOverlay.style.background = `rgba(0, 0, 0, ${(state.wpDim / 100).toFixed(2)})`;

  el.rangeWpOpacity.value = state.wpOpacity;
  el.valWpOpacity.textContent = `${state.wpOpacity}%`;
  el.rangeWpBlur.value = state.wpBlur;
  el.valWpBlur.textContent = `${state.wpBlur}px`;
  el.rangeWpDim.value = state.wpDim;
  el.valWpDim.textContent = `${state.wpDim}%`;
  el.selectWpFit.value = state.wpFit;

  renderWallpaperGallery();
}

function renderPresetThemes() {
  el.presetThemes.innerHTML = "";
  PRESET_THEMES.forEach((preset) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `preset-btn ${state.themeId === preset.id ? "active" : ""}`;
    btn.innerHTML = `
      <div class="preset-swatches">
        <span style="background:${preset.bg}"></span>
        <span style="background:${preset.surface}"></span>
        <span style="background:${preset.accent}"></span>
      </div>
      <span class="preset-name">${preset.name}</span>
    `;
    btn.addEventListener("click", () => {
      state.themeId = preset.id;
      state.themeName = preset.name;
      state.bg = preset.bg;
      state.surface = preset.surface;
      state.text = preset.text;
      state.accent = preset.accent;
      state.cardOpacity = preset.cardOpacity;
      state.glassBlur = preset.glassBlur;
      saveSettings();
      applyTheme();
      showToast(`"${preset.name}" teması uygulandı`);
    });
    el.presetThemes.appendChild(btn);
  });
}

function renderWallpaperGallery() {
  el.wallpaperGallery.innerHTML = "";
  const all = [...BUILTIN_WALLPAPERS, ...customWallpapers];

  all.forEach((wp) => {
    const item = document.createElement("div");
    item.className = `wp-thumb ${
      !state.wallpaperUrl && state.wallpaperId === wp.id ? "active" : ""
    }`;
    item.title = wp.name;
    item.style.backgroundImage = wp.isCssGradient ? wp.src : `url("${wp.src}")`;

    item.addEventListener("click", () => {
      state.wallpaperUrl = "";
      state.wallpaperId = wp.id;
      saveSettings();
      applyWallpaper();
      showToast(`Duvar kağıdı değiştirildi: ${wp.name}`);
    });

    if (!wp.isCssGradient) {
      const del = document.createElement("button");
      del.type = "button";
      del.className = "wp-delete";
      del.textContent = "✕";
      del.title = "Sil";
      del.addEventListener("click", async (e) => {
        e.stopPropagation();
        await deleteWallpaperFromDB(wp.id);
        customWallpapers = customWallpapers.filter((w) => w.id !== wp.id);
        if (state.wallpaperId === wp.id) {
          state.wallpaperId = BUILTIN_WALLPAPERS[0].id;
          saveSettings();
        }
        applyWallpaper();
        showToast("Duvar kağıdı silindi");
      });
      item.appendChild(del);
    }

    el.wallpaperGallery.appendChild(item);
  });
}

// Dosya Yükleme İşleyicisi
function handleWallpaperFile(file) {
  if (!file || !file.type.startsWith("image/")) {
    showToast("Lütfen geçerli bir görsel dosyası seçin.");
    return;
  }

  const reader = new FileReader();
  reader.onload = async () => {
    const newWp = {
      id: `custom-${Date.now()}`,
      name: file.name.replace(/\.[^.]+$/, "").slice(0, 20),
      src: reader.result,
      isCssGradient: false,
    };
    await saveWallpaperToDB(newWp);
    customWallpapers.unshift(newWp);
    state.wallpaperUrl = "";
    state.wallpaperId = newWp.id;
    saveSettings();
    applyWallpaper();
    showToast("Özel duvar kağıdın yüklendi!");
  };
  reader.readAsDataURL(file);
}

// Olay Dinleyicileri
function bindEvents() {
  // Sekme geçişleri
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".nav-item").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
    });
  });

  // Özel renkler
  const bindColor = (input, key) => {
    input.addEventListener("input", (e) => {
      state[key] = e.target.value;
      state.themeId = "custom";
      state.themeName = "Özel Tema";
      saveSettings();
      applyTheme();
    });
  };
  bindColor(el.colorAccent, "accent");
  bindColor(el.colorBg, "bg");
  bindColor(el.colorSurface, "surface");
  bindColor(el.colorText, "text");

  // Kart saydamlığı & blur
  el.rangeCardOpacity.addEventListener("input", (e) => {
    state.cardOpacity = Number(e.target.value);
    saveSettings();
    applyTheme();
  });

  el.rangeGlassBlur.addEventListener("input", (e) => {
    state.glassBlur = Number(e.target.value);
    saveSettings();
    applyTheme();
  });

  // Dropzone
  el.dropzone.addEventListener("click", () => el.inputWallpaperFile.click());
  el.dropzone.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") el.inputWallpaperFile.click();
  });
  el.inputWallpaperFile.addEventListener("change", (e) => {
    if (e.target.files[0]) handleWallpaperFile(e.target.files[0]);
    e.target.value = "";
  });

  el.dropzone.addEventListener("dragover", (e) => {
    e.preventDefault();
    el.dropzone.classList.add("dragover");
  });
  el.dropzone.addEventListener("dragleave", () => {
    el.dropzone.classList.remove("dragover");
  });
  el.dropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    el.dropzone.classList.remove("dragover");
    if (e.dataTransfer.files[0]) handleWallpaperFile(e.dataTransfer.files[0]);
  });

  // URL ile duvar kağıdı
  el.formWallpaperUrl.addEventListener("submit", (e) => {
    e.preventDefault();
    const url = el.inputWallpaperUrl.value.trim();
    if (!url) return;
    state.wallpaperUrl = url;
    state.wallpaperId = "";
    saveSettings();
    applyWallpaper();
    el.inputWallpaperUrl.value = "";
    showToast("URL duvar kağıdı uygulandı");
  });

  el.btnClearWallpaper.addEventListener("click", () => {
    state.wallpaperUrl = "";
    state.wallpaperId = "";
    saveSettings();
    applyWallpaper();
    showToast("Duvar kağıdı kaldırıldı");
  });

  // Duvar kağıdı ayar sliderları
  el.rangeWpOpacity.addEventListener("input", (e) => {
    state.wpOpacity = Number(e.target.value);
    saveSettings();
    applyWallpaper();
  });
  el.rangeWpBlur.addEventListener("input", (e) => {
    state.wpBlur = Number(e.target.value);
    saveSettings();
    applyWallpaper();
  });
  el.rangeWpDim.addEventListener("input", (e) => {
    state.wpDim = Number(e.target.value);
    saveSettings();
    applyWallpaper();
  });
  el.selectWpFit.addEventListener("change", (e) => {
    state.wpFit = e.target.value;
    saveSettings();
    applyWallpaper();
  });

  // Dışa aktar / İçe aktar / Sıfırla
  el.btnExport.addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "tebhos-tema.json";
    a.click();
    URL.revokeObjectURL(a.href);
    showToast("Tema ayarları indirildi");
  });

  el.inputImport.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        state = { ...DEFAULT_STATE, ...parsed };
        saveSettings();
        applyTheme();
        applyWallpaper();
        showToast("Tema ayarları içe aktarıldı!");
      } catch {
        showToast("Geçersiz JSON dosyası");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  });

  el.btnReset.addEventListener("click", () => {
    state = { ...DEFAULT_STATE };
    saveSettings();
    applyTheme();
    applyWallpaper();
    showToast("Varsayılan ayarlara dönüldü");
  });
}

async function init() {
  customWallpapers = await getAllSavedWallpapers();
  bindEvents();
  applyTheme();
  applyWallpaper();
}

init();
