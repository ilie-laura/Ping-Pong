(() => {
  const CURRENT_YEAR = new Date().getFullYear();
  const BASE_START_YEAR = 2022;
  const AUTHOR_NAME = "Laura Ilie";

  // SVG Motifs for yearly book covers & title spreads (unique design per year)
  const MOTIFS = {
    blossom: `
      <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
        <path d="M40 68V22" />
        <path d="M40 50c-11-2-18-10-16-19 9-1 16 6 16 19z" />
        <path d="M40 38c11-3 18-11 16-20-9 0-16 7-16 20z" />
        <path d="M40 24c-7-7-7-15 0-19 7 4 7 12 0 19z" />
        <circle cx="22" cy="18" r="2.2" fill="currentColor" />
        <circle cx="59" cy="48" r="1.8" fill="currentColor" />
      </svg>`,
    waves: `
      <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="53" cy="24" r="9" />
        <path d="M12 46c8-7 16-7 24 0s16 7 24 0 10-4 12-2" />
        <path d="M10 57c9-6 18-6 27 0s18 6 27 0 8-3 10-1" />
        <path d="M18 35c5-4 10-4 15 0" />
      </svg>`,
    sunburst: `
      <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">
        <circle cx="40" cy="40" r="14" />
        <circle cx="40" cy="40" r="19" stroke-dasharray="2 5" />
        <path d="M40 10v7M40 63v7M10 40h7M63 40h7M19 19l5 5M56 56l5 5M61 19l-5 5M24 56l-5 5" />
      </svg>`,
    stars: `
      <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
        <path d="M47 18a19 19 0 1 0 17 28 15 15 0 0 1-17-28z" />
        <path d="M55 18l2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5z" />
        <path d="M22 22l1.5 3.5 3.5 1.5-3.5 1.5L22 32l-1.5-3.5L17 27l3.5-1.5L22 22z" />
        <circle cx="60" cy="58" r="2" fill="currentColor" />
      </svg>`,
    ribbon: `
      <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
        <path d="M40 58c-16-10-22-21-22-30a12 12 0 0 1 22-6 12 12 0 0 1 22 6c0 9-6 20-22 30z" />
        <path d="M40 58l-7 13M40 58l7 13" />
        <circle cx="40" cy="34" r="3.5" />
      </svg>`,
    butterfly: `
      <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
        <path d="M40 24v34" />
        <path d="M40 32c-10-14-24-12-22 2 1 9 11 12 22 7z" />
        <path d="M40 32c10-14 24-12 22 2-1 9-11 12-22 7z" />
        <path d="M40 42c-9 2-17 10-12 17 5 6 12 0 12-9z" />
        <path d="M40 42c9 2 17 10 12 17-5 6-12 0-12-9z" />
        <path d="M37 24c-2-5-6-7-9-6M43 24c2-5 6-7 9-6" />
      </svg>`,
  };

  // Helper to generate cute SVG sample pages for archived past years
  function makeSampleIllustration(title, bgTop, bgBot, accent, motifType) {
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 320">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${bgTop}" />
            <stop offset="100%" stop-color="${bgBot}" />
          </linearGradient>
          <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(184,35,91,0.08)" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="420" height="320" rx="14" fill="url(#g)" />
        <rect width="420" height="320" rx="14" fill="url(#grid)" />
        <rect x="18" y="18" width="384" height="284" rx="10" fill="none" stroke="${accent}" stroke-width="2" stroke-dasharray="6 6" opacity="0.55" />
        ${
          motifType === "cat"
            ? `<g transform="translate(115, 58)">
                 <rect x="20" y="95" width="150" height="90" rx="12" fill="#fff7f9" stroke="#6f2247" stroke-width="3"/>
                 <circle cx="95" cy="95" r="38" fill="#ffb3c9" stroke="#6f2247" stroke-width="3"/>
                 <polygon points="64,72 74,40 90,62" fill="#ffb3c9" stroke="#6f2247" stroke-width="3"/>
                 <polygon points="126,72 116,40 100,62" fill="#ffb3c9" stroke="#6f2247" stroke-width="3"/>
                 <circle cx="82" cy="92" r="4" fill="#6f2247"/><circle cx="108" cy="92" r="4" fill="#6f2247"/>
                 <path d="M91 102q4 5 8 0" fill="none" stroke="#6f2247" stroke-width="2.5" stroke-linecap="round"/>
                 <path d="M36 135h118" stroke="${accent}" stroke-width="2.5" stroke-linecap="round"/>
                 <text x="95" y="162" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="16" fill="#6f2247">mici schițe roz</text>
               </g>`
            : motifType === "garden"
              ? `<g transform="translate(80, 46)">
                   <path d="M130 200V95" stroke="#b8235b" stroke-width="3" stroke-linecap="round"/>
                   <circle cx="130" cy="80" r="22" fill="#ff70a6" stroke="#8f1845" stroke-width="3"/>
                   <circle cx="106" cy="90" r="16" fill="#ffd6e7" stroke="#8f1845" stroke-width="2.5"/>
                   <circle cx="154" cy="90" r="16" fill="#ffd6e7" stroke="#8f1845" stroke-width="2.5"/>
                   <circle cx="130" cy="80" r="9" fill="#ffd166" />
                   <path d="M130 155c-24-4-34-20-30-34 18-2 30 12 30 34z" fill="#ff9bc2" stroke="#8f1845" stroke-width="2.5"/>
                   <path d="M130 140c24-4 34-20 30-34-18-2-30 12-30 34z" fill="#ff9bc2" stroke="#8f1845" stroke-width="2.5"/>
                 </g>`
              : motifType === "stars"
                ? `<g transform="translate(70, 52)">
                     <rect x="10" y="10" width="260" height="190" rx="14" fill="#591c45" />
                     <path d="M155 48a42 42 0 1 0 36 62 34 34 0 0 1-36-62z" fill="#ffd166" />
                     <circle cx="70" cy="70" r="4" fill="#ffb3d1" /><circle cx="220" cy="60" r="5" fill="#fff" />
                     <circle cx="95" cy="145" r="3" fill="#ffd166" /><circle cx="215" cy="150" r="4" fill="#ff85b3" />
                     <path d="M190 42l3 8 8 3-8 3-3 8-3-8-8-3 8-3 3-8z" fill="#fff" />
                   </g>`
                : `<g transform="translate(90, 56)">
                     <circle cx="120" cy="96" r="56" fill="#ff85a1" opacity="0.25"/>
                     <circle cx="120" cy="96" r="36" fill="#ff5c8a" stroke="#8f1845" stroke-width="3"/>
                     <path d="M35 154c38-20 74-20 110 0s60 14 76 0" fill="none" stroke="#b8235b" stroke-width="3" stroke-linecap="round"/>
                     <path d="M52 174c34-14 68-14 100 0s52 10 66 0" fill="none" stroke="#e83e7c" stroke-width="2.5" stroke-linecap="round"/>
                   </g>`
        }
        <text x="210" y="286" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="14" fill="#6f2247">${title}</text>
      </svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }

  // Yearly cover presets (each year gets a distinct cutesy pink/berry cover design)
  const YEAR_PRESETS = {
    2026: {
      title: "Lucruri mărunte",
      subtitle: "UN PIC DIN FIECARE ZI",
      bg: "#d63b73",
      shadow: "#8d1b46",
      motif: "blossom",
      startDate: "01.01.2026",
      samples: [],
    },
    2025: {
      title: "Zile în roz",
      subtitle: "DESENE & GÂNDURI",
      bg: "#9f2867",
      shadow: "#661440",
      motif: "waves",
      startDate: "12.01.2025",
      samples: [
        {
          id: "s-2025-1",
          caption: "Pauză de ceai și pisici",
          createdAt: "18.02.2025",
          src: makeSampleIllustration("Schiță de februarie", "#fff4f8", "#ffe0ed", "#e83e7c", "cat"),
        },
        {
          id: "s-2025-2",
          caption: "Flori din grădina de vară",
          createdAt: "09.06.2025",
          src: makeSampleIllustration("Studiu floral", "#fff7fa", "#ffdbe9", "#c92a67", "garden"),
        },
        {
          id: "s-2025-3",
          caption: "Apus peste mare",
          createdAt: "24.08.2025",
          src: makeSampleIllustration("Vacanță rozalie", "#fff3f0", "#ffd7de", "#d63b73", "sun"),
        },
      ],
    },
    2024: {
      title: "Pe undeva",
      subtitle: "UN JURNAL DE CĂLĂTORIE",
      bg: "#cf4760",
      shadow: "#8a2337",
      motif: "sunburst",
      startDate: "03.05.2024",
      samples: [
        {
          id: "s-2024-1",
          caption: "Soare de mai",
          createdAt: "14.05.2024",
          src: makeSampleIllustration("Lumină caldă", "#fff5f2", "#ffd6df", "#cf4760", "sun"),
        },
        {
          id: "s-2024-2",
          caption: "Buchet pe fereastră",
          createdAt: "19.07.2024",
          src: makeSampleIllustration("Atelier de vară", "#fff6f9", "#ffe0ec", "#e83e7c", "garden"),
        },
      ],
    },
    2023: {
      title: "Sub stele",
      subtitle: "SCHIȚE DE SEARĂ",
      bg: "#7d2960",
      shadow: "#4d1439",
      motif: "stars",
      startDate: "14.02.2023",
      samples: [
        {
          id: "s-2023-1",
          caption: "Cer cu sclipici",
          createdAt: "22.09.2023",
          src: makeSampleIllustration("Noapte senină", "#fdf2f8", "#f7d4e6", "#7d2960", "stars"),
        },
        {
          id: "s-2023-2",
          caption: "Pisica de la birou",
          createdAt: "04.11.2023",
          src: makeSampleIllustration("Seară liniștită", "#fff5f9", "#ffdbe9", "#b8235b", "cat"),
        },
      ],
    },
    2022: {
      title: "Primul caiet",
      subtitle: "ÎNCEPUTURI CU DRAG",
      bg: "#b8446c",
      shadow: "#782442",
      motif: "ribbon",
      startDate: "01.03.2022",
      samples: [
        {
          id: "s-2022-1",
          caption: "Prima floare desenată",
          createdAt: "11.03.2022",
          src: makeSampleIllustration("Primul sketchbook", "#fff6f9", "#ffdfec", "#b8446c", "garden"),
        },
      ],
    },
  };

  // Automatic cover generator for any future year (e.g., 2027, 2028...)
  const FUTURE_THEMES = [
    {
      title: "Petale și stele",
      subtitle: "PAGINI NOI DE ATELIER",
      bg: "#e0467e",
      shadow: "#9c224f",
      motif: "butterfly",
    },
    {
      title: "Zâmbete în creion",
      subtitle: "JURNAL DE CULORI",
      bg: "#b8326a",
      shadow: "#781841",
      motif: "ribbon",
    },
    {
      title: "Dimineți roz",
      subtitle: "IDEI & ACUARELĂ",
      bg: "#d94f6d",
      shadow: "#8f273e",
      motif: "blossom",
    },
    {
      title: "Constelații mici",
      subtitle: "CARNET DE VISE",
      bg: "#8f2d68",
      shadow: "#57163e",
      motif: "stars",
    },
  ];

  function buildBookMeta(year) {
    const preset = YEAR_PRESETS[year];
    const locked = year < CURRENT_YEAR;
    if (preset) {
      return {
        year,
        locked,
        endDate: locked ? `31.12.${year}` : "prezent",
        ...preset,
      };
    }
    const theme = FUTURE_THEMES[Math.abs(year - 2027) % FUTURE_THEMES.length];
    return {
      year,
      locked,
      startDate: `01.01.${year}`,
      endDate: locked ? `31.12.${year}` : "prezent",
      samples: [],
      ...theme,
    };
  }

  function getAllYears() {
    const years = [];
    for (let y = CURRENT_YEAR; y >= BASE_START_YEAR; y--) {
      years.push(y);
    }
    return years;
  }

  // ======================================================
  // PERSISTENT STORAGE (IndexedDB with localStorage fallback)
  // ======================================================
  const DB_NAME = "SkyArcadeSketchbookDB";
  const DB_VERSION = 1;
  const STORE_NAME = "yearPages";
  const LS_FALLBACK_KEY = "sky_arcade_sketchbook_pages_v1";

  function openDb() {
    return new Promise((resolve, reject) => {
      if (!("indexedDB" in window)) {
        reject(new Error("IndexedDB unavailable"));
        return;
      }
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: "year" });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function loadAllDataFromStorage() {
    try {
      const db = await openDb();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readonly");
        const store = tx.objectStore(STORE_NAME);
        const req = store.getAll();
        req.onsuccess = () => {
          const map = {};
          for (const row of req.result || []) {
            map[row.year] = {
              pages: row.pages || [],
              customCover: row.customCover || null,
              customBackCover: row.customBackCover || null,
              customTitle: row.customTitle || "",
            };
          }
          resolve(map);
        };
        req.onerror = () => reject(req.error);
      });
    } catch {
      try {
        const raw = JSON.parse(localStorage.getItem(LS_FALLBACK_KEY) || "{}");
        const map = {};
        for (const [k, v] of Object.entries(raw)) {
          map[k] = Array.isArray(v)
            ? { pages: v, customCover: null, customBackCover: null, customTitle: "" }
            : {
                pages: v.pages || [],
                customCover: v.customCover || null,
                customBackCover: v.customBackCover || null,
                customTitle: v.customTitle || "",
              };
        }
        return map;
      } catch {
        return {};
      }
    }
  }

  async function saveYearDataToStorage(year, yearData) {
    const payload = {
      year,
      pages: yearData.pages || [],
      customCover: yearData.customCover || null,
      customBackCover: yearData.customBackCover || null,
      customTitle: yearData.customTitle || "",
    };
    try {
      const db = await openDb();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readwrite");
        tx.objectStore(STORE_NAME).put(payload);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    } catch {
      try {
        const existing = JSON.parse(localStorage.getItem(LS_FALLBACK_KEY) || "{}");
        existing[year] = payload;
        localStorage.setItem(LS_FALLBACK_KEY, JSON.stringify(existing));
      } catch {
        // Ignore storage quota errors gracefully
      }
    }
  }

  // Optimize huge camera photos gently while keeping small drawings untouched
  function readImageFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Nu am putut citi imaginea"));
      reader.onload = () => {
        const rawUrl = String(reader.result);
        const img = new Image();
        img.onload = () => {
          const maxDim = 1500;
          if (img.width <= maxDim && img.height <= maxDim && file.size <= 1_400_000) {
            resolve(rawUrl);
            return;
          }
          const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const mime = file.type === "image/png" ? "image/png" : "image/jpeg";
          resolve(canvas.toDataURL(mime, 0.88));
        };
        img.onerror = () => resolve(rawUrl);
        img.src = rawUrl;
      };
      reader.readAsDataURL(file);
    });
  }

  // ======================================================
  // APPLICATION STATE
  // ======================================================
  const state = {
    years: getAllYears(),
    books: {},
    userDataByYear: {},
    filterYear: "all",
    viewMode: "stack", // "stack" | "grid"
    selectedStackYear: CURRENT_YEAR,
    activeYear: null,
    modalMode: "reader", // "reader" | "manager"
    spreadIndex: 0,
    isFlipping: false,
    pendingSlotId: null,
  };

  // DOM References
  const heroCurrentYearEl = document.getElementById("hero-current-year");
  const ruleCurrentYearEl = document.getElementById("rule-current-year");
  const openCurrentBtn = document.getElementById("open-current-btn");
  const addPagesHeroBtn = document.getElementById("add-pages-hero-btn");
  const yearFiltersEl = document.getElementById("year-filters");
  const bookCountEl = document.getElementById("book-count");
  const viewStackBtn = document.getElementById("view-stack-btn");
  const viewGridBtn = document.getElementById("view-grid-btn");
  const collectionContainer = document.getElementById("collection-container");

  const fileInput = document.getElementById("image-file-input");
  const pageSlotFileInput = document.getElementById("page-slot-file-input");
  const coverFrontFileInput = document.getElementById("cover-front-file-input");
  const coverBackFileInput = document.getElementById("cover-back-file-input");

  const modalBackdrop = document.getElementById("sketch-modal");
  const modalKicker = document.getElementById("modal-kicker");
  const modalTitle = document.getElementById("modal-title");
  const modalLockedPill = document.getElementById("modal-locked-pill");
  const toggleModeBtn = document.getElementById("toggle-mode-btn");
  const closeModalBtn = document.getElementById("close-modal-btn");

  const readerView = document.getElementById("reader-view");
  const managerView = document.getElementById("manager-view");

  const closedCoverStage = document.getElementById("closed-cover-stage");
  const bookShell = document.getElementById("book-shell");
  const pageLeftEl = document.getElementById("page-left");
  const pageRightEl = document.getElementById("page-right");
  const pageLeftContent = document.getElementById("page-left-content");
  const pageRightContent = document.getElementById("page-right-content");
  const leftPageLabel = document.getElementById("left-page-label");
  const rightPageLabel = document.getElementById("right-page-label");
  const leftPageCaption = document.getElementById("left-page-caption");
  const rightPageCaption = document.getElementById("right-page-caption");
  const prevPageBtn = document.getElementById("prev-page-btn");
  const nextPageBtn = document.getElementById("next-page-btn");
  const pageQuickEditBtn = document.getElementById("page-quick-edit-btn");
  const pageLockIcon = document.getElementById("page-lock-icon");
  const flipLayer = document.getElementById("flip-layer");

  const coverFrontPreview = document.getElementById("cover-front-preview");
  const coverBackPreview = document.getElementById("cover-back-preview");
  const coverTitleInput = document.getElementById("cover-title-input");
  const uploadFrontCoverBtn = document.getElementById("upload-front-cover-btn");
  const resetFrontCoverBtn = document.getElementById("reset-front-cover-btn");
  const uploadBackCoverBtn = document.getElementById("upload-back-cover-btn");
  const resetBackCoverBtn = document.getElementById("reset-back-cover-btn");
  const managerCount = document.getElementById("manager-count");
  const managerAddBlankBtn = document.getElementById("manager-add-blank-btn");
  const managerAddBtn = document.getElementById("manager-add-btn");
  const dropzone = document.getElementById("dropzone");
  const managerGrid = document.getElementById("manager-grid");

  function isYearLocked(year) {
    return year < CURRENT_YEAR;
  }

  function createInitialDefaultPages() {
    return [
      {
        id: "init-page-1",
        caption: "Pagina 1",
        createdAt: formatDateRo(),
        src: null,
      },
      {
        id: "init-page-2",
        caption: "Pagina 2",
        createdAt: formatDateRo(),
        src: null,
      },
    ];
  }

  function getUserYearData(year) {
    return (
      state.userDataByYear[year] || {
        pages: isYearLocked(year) ? [] : createInitialDefaultPages(),
        customCover: null,
        customBackCover: null,
        customTitle: "",
      }
    );
  }

  function getEffectiveBook(year) {
    const base = state.books[year];
    if (!base) return null;
    const saved = getUserYearData(year);
    return {
      ...base,
      title: saved.customTitle ? saved.customTitle : base.title,
      customCover: saved.customCover || null,
      customBackCover: saved.customBackCover || null,
    };
  }

  function getPagesForYear(year) {
    const book = state.books[year];
    if (!book) return [];
    if (book.locked) {
      return book.samples || [];
    }
    return getUserYearData(year).pages || [];
  }

  function getTotalSpreads(year) {
    const pages = getPagesForYear(year);
    const contentSpreads = Math.max(1, Math.ceil(pages.length / 2));
    // 0: Front Cover, 1..contentSpreads: Pages (2 per spread), last: Back Cover
    return 1 + contentSpreads + 1;
  }

  function formatDateRo(date = new Date()) {
    const d = String(date.getDate()).padStart(2, "0");
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const y = date.getFullYear();
    return `${d}.${m}.${y}`;
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ======================================================
  // RENDER COLLECTION (STACK OF BOOKS & GRID)
  // ======================================================
  function renderFilters() {
    const pills = [
      `<span class="filter-label">Anul</span>`,
      `<button class="year-pill ${state.filterYear === "all" ? "active" : ""}" data-year="all" type="button">Toți anii</button>`,
      ...state.years.map(
        (y) =>
          `<button class="year-pill ${state.filterYear === y ? "active" : ""}" data-year="${y}" type="button">${
            y < CURRENT_YEAR ? `🔒 ${y}` : `${y}`
          }</button>`,
      ),
    ];
    yearFiltersEl.innerHTML = pills.join("");
  }

  function renderCoverMarkup(book, side = "front") {
    const isBack = side === "back";
    const imgSrc = isBack ? book.customBackCover : book.customCover;

    if (imgSrc) {
      return `
      <div class="book-cover-wrap">
        <div class="book-cover has-custom-cover" style="--book-bg: ${book.bg}; --book-shadow: ${book.shadow};">
          <img class="cover-custom-img" src="${imgSrc}" alt="${isBack ? "Copertă spate" : "Copertă față"} ${escapeHtml(book.title)}" />
          <span class="cover-spine-tint" aria-hidden="true"></span>
          <span class="cover-custom-overlay">${isBack ? "Copertă spate" : escapeHtml(book.title)} · ${book.year}</span>
        </div>
      </div>`;
    }

    if (isBack) {
      return `
      <div class="book-cover-wrap">
        <div class="book-cover" style="--book-bg: ${book.bg}; --book-shadow: ${book.shadow};">
          <div class="cover-head">
            <span class="cover-subtitle">COPERTĂ SPATE</span>
          </div>
          <div class="cover-motif" style="width:46px;height:46px;" aria-hidden="true">${MOTIFS[book.motif]}</div>
          <span class="cover-year" style="font-size:0.8rem;">${book.year}</span>
        </div>
      </div>`;
    }

    return `
      <div class="book-cover-wrap">
        <div class="book-cover" style="--book-bg: ${book.bg}; --book-shadow: ${book.shadow};">
          <div class="cover-head">
            <span class="cover-title">${escapeHtml(book.title)}</span>
            <span class="cover-subtitle">${escapeHtml(book.subtitle)}</span>
          </div>
          <div class="cover-motif" aria-hidden="true">${MOTIFS[book.motif]}</div>
          <span class="cover-year">${book.year}</span>
        </div>
      </div>`;
  }

  function renderCollection() {
    const visibleYears =
      state.filterYear === "all" ? state.years : state.years.filter((y) => y === state.filterYear);

    const n = visibleYears.length;
    bookCountEl.textContent = n === 1 ? "1 sketchbook" : `${n} sketchbook-uri`;

    if (state.viewMode === "stack") {
      renderStackView(visibleYears);
    } else {
      renderGridView(visibleYears);
    }
  }

  function renderStackView(visibleYears) {
    if (!visibleYears.includes(state.selectedStackYear)) {
      state.selectedStackYear = visibleYears[0];
    }
    const spotlightBook = getEffectiveBook(state.selectedStackYear);
    const spotlightPages = getPagesForYear(spotlightBook.year);

    const stackItemsHtml = visibleYears
      .map((y) => {
        const b = getEffectiveBook(y);
        const count = getPagesForYear(y).length;
        const selected = y === state.selectedStackYear;
        return `
          <button
            class="stack-book-item ${selected ? "is-selected" : ""}"
            type="button"
            data-stack-year="${y}"
            aria-label="Selectează sketchbook-ul ${y}: ${escapeHtml(b.title)}"
          >
            <div class="stack-slab" style="--book-bg: ${b.bg}; --book-shadow: ${b.shadow};">
              ${!b.locked ? `<span class="stack-bookmark-ribbon" aria-hidden="true"></span>` : ""}
              <div class="stack-slab-left">
                <span class="stack-slab-year">${b.year} · ${b.locked ? "ARHIVĂ SIGILATĂ" : "ÎN LUCRU"}</span>
                <span class="stack-slab-title">${escapeHtml(b.title)}</span>
              </div>
              <div class="stack-slab-right">
                <span class="stack-status-chip ${b.locked ? "" : "is-open"}">
                  ${b.locked ? "🔒 Închis" : "✏️ Deschis"}
                </span>
                <span class="stack-pages-count">${count} ${count === 1 ? "pagină" : "pagini"}</span>
              </div>
            </div>
          </button>`;
      })
      .join("");

    collectionContainer.innerHTML = `
      <div class="books-stack-stage">
        <div class="stack-pile" role="list" aria-label="Teanc de sketchbook-uri pe ani">
          ${stackItemsHtml}
        </div>
        <div class="stack-spotlight">
          ${renderCoverMarkup(spotlightBook)}
          <div class="spotlight-meta">
            <h2>${escapeHtml(spotlightBook.title)} (${spotlightBook.year})</h2>
            <p>
              ${spotlightBook.startDate} — ${spotlightBook.endDate} ·
              ${spotlightPages.length} ${spotlightPages.length === 1 ? "imagine" : "imagini"}
              ${spotlightBook.locked ? " · 🔒 Închis la finalul anului" : ""}
            </p>
            <div class="spotlight-actions">
              <button class="btn-pink" type="button" data-open-year="${spotlightBook.year}">
                📖 Răsfoiește caietul
              </button>
              ${
                !spotlightBook.locked
                  ? `<button class="btn-soft" type="button" data-edit-year="${spotlightBook.year}">
                       ✏️ Copertă & imagini
                     </button>`
                  : ""
              }
            </div>
          </div>
        </div>
      </div>`;
  }

  function renderGridView(visibleYears) {
    const cardsHtml = visibleYears
      .map((y) => {
        const b = getEffectiveBook(y);
        const count = getPagesForYear(y).length;
        return `
          <article class="book-card">
            <div
              class="book-stage"
              role="button"
              tabindex="0"
              data-open-year="${b.year}"
              aria-label="Deschide sketchbook-ul ${b.year}: ${escapeHtml(b.title)}"
            >
              ${
                b.locked
                  ? `<span class="book-badge-top is-locked">🔒 Închis · ${b.year}</span>`
                  : `<span class="book-badge-top"><span class="dot-live"></span> În lucru</span>`
              }
              ${renderCoverMarkup(b)}
              ${
                !b.locked
                  ? `<button
                       class="book-edit-fab"
                       type="button"
                       data-edit-year="${b.year}"
                       aria-label="Gestionează imaginile pentru ${b.year}"
                       title="Adaugă sau editează imagini"
                     >
                       ✏️
                     </button>`
                  : ""
              }
            </div>
            <div class="book-meta-row">
              <div>
                <h3 class="book-meta-title">${escapeHtml(b.title)}</h3>
                <p class="book-meta-dates">${b.startDate} — ${b.endDate}</p>
              </div>
              <div class="book-meta-right">
                <span class="book-open-arrow" aria-hidden="true">↗</span>
                <span>${count} ${count === 1 ? "pagină" : "pagini"}</span>
              </div>
            </div>
          </article>`;
      })
      .join("");

    collectionContainer.innerHTML = `<div class="books-grid">${cardsHtml}</div>`;
  }

  // ======================================================
  // SPREAD & COVER CONTENT BUILDERS (FRONT TO BACK)
  // ======================================================
  function renderClosedCover(book, side, animClass = "") {
    const isBack = side === "back";
    const customImg = isBack ? book.customBackCover : book.customCover;
    const hasCustom = Boolean(customImg);
    const classes = [
      "closed-cover-book",
      isBack ? "is-back-cover" : "",
      hasCustom ? "has-custom" : "",
      animClass,
    ]
      .filter(Boolean)
      .join(" ");

    const mainHtml = hasCustom
      ? `
        <img class="closed-cover-custom-img" src="${customImg}" alt="${isBack ? "Copertă spate" : "Copertă față"} ${escapeHtml(book.title)}" />
        <span class="closed-cover-spine-shade" aria-hidden="true"></span>
        <div class="closed-cover-pill">
          <h3 class="closed-cover-title" style="font-size:1.25rem;">${escapeHtml(book.title)}</h3>
          <p class="closed-cover-sub">${isBack ? `Copertă spate · ${book.year}` : `${book.year} · ${escapeHtml(book.subtitle)}`}</p>
        </div>`
      : isBack
        ? `
          <div class="closed-cover-motif" style="width:68px;height:68px;" aria-hidden="true">${MOTIFS[book.motif]}</div>
          <div class="back-cover-colophon">
            <span>${escapeHtml(book.title)} · ${book.year}</span>
            <span>${
              book.locked
                ? `Închis la finalul anului (${book.endDate}) 🔒`
                : "Copertă spate · Caiet în lucru ✨"
            }</span>
          </div>
          <span class="closed-cover-year" style="font-size:0.95rem;">Sky Arcade · ${AUTHOR_NAME}</span>`
        : `
          <div>
            <h3 class="closed-cover-title">${escapeHtml(book.title)}</h3>
            <p class="closed-cover-sub">${escapeHtml(book.subtitle)}</p>
          </div>
          <div class="closed-cover-motif" aria-hidden="true">${MOTIFS[book.motif]}</div>
          <span class="closed-cover-year">${book.year}</span>`;

    const barHtml = isBack
      ? `
        <footer class="cover-bottom-bar">
          <button class="page-arrow-btn" type="button" data-cover-nav="prev" aria-label="Înapoi la pagini">
            ←
          </button>
          <div class="page-icons-cluster">
            <span class="page-mini-icon" aria-hidden="true">${book.locked ? "🔒" : "✿"}</span>
            <span class="page-num-label">Copertă spate</span>
            ${
              !book.locked
                ? `<button class="page-mini-icon" type="button" data-action="open-manager" title="Personalizează coperta spate">＋</button>`
                : ""
            }
          </div>
          <button class="page-arrow-btn" type="button" disabled aria-label="Sfârșitul caietului">
            →
          </button>
        </footer>`
      : `
        <footer class="cover-bottom-bar">
          <button class="page-arrow-btn" type="button" disabled aria-label="Începutul caietului">
            ←
          </button>
          <div class="page-icons-cluster">
            <span class="page-mini-icon" aria-hidden="true">✿</span>
            <span class="page-num-label">Copertă · ${book.year}</span>
            ${
              !book.locked
                ? `<button class="page-mini-icon" type="button" data-action="open-manager" title="Schimbă coperțile sau paginile">＋</button>`
                : `<span class="page-mini-icon" title="Caiet închis">🔒</span>`
            }
          </div>
          <button class="page-arrow-btn" type="button" data-cover-nav="next" aria-label="Deschide sketchbook-ul">
            →
          </button>
        </footer>`;

    closedCoverStage.innerHTML = `
      <div class="${classes}" id="active-closed-cover" style="--book-bg: ${book.bg}; --book-shadow: ${book.shadow};">
        <div class="closed-cover-main">${mainHtml}</div>
        ${barHtml}
      </div>`;
  }

  function getSpreadSides(year, spreadIdx) {
    const book = getEffectiveBook(year);
    const pages = getPagesForYear(year);

    const leftIdx = (spreadIdx - 1) * 2;
    const rightIdx = leftIdx + 1;
    const leftPage = pages[leftIdx];
    const rightPage = pages[rightIdx];

    return {
      leftLabel: `Pag. ${leftIdx + 1}`,
      rightLabel: `Pag. ${rightIdx + 1}`,
      leftIsFullImage: Boolean(leftPage && leftPage.src),
      rightIsFullImage: Boolean(rightPage && rightPage.src),
      leftCaption: leftPage && leftPage.src ? leftPage.caption || "" : "",
      rightCaption: rightPage && rightPage.src ? rightPage.caption || "" : "",
      leftHtml: buildImagePageHtml(book, leftPage, leftIdx),
      rightHtml: buildImagePageHtml(book, rightPage, rightIdx),
    };
  }

  function buildImagePageHtml(book, pageItem, pageIndex) {
    if (pageItem && pageItem.src) {
      return `
        <div class="sketch-frame">
          <img src="${pageItem.src}" alt="${escapeHtml(pageItem.caption || `Pagina ${pageIndex + 1}`)}" />
        </div>`;
    }

    if (!book.locked) {
      if (pageItem) {
        return `
          <div class="empty-page-cta">
            <p><strong>${escapeHtml(pageItem.caption || `Pagina ${pageIndex + 1}`)}</strong><br />Alege un desen sau o poză pentru această pagină.</p>
            <button class="btn-pink" type="button" data-upload-slot="${escapeHtml(pageItem.id)}">
              🖼️ Pune imagine
            </button>
          </div>`;
      }
      return `
        <div class="empty-page-cta">
          <p>Loc liber pentru încă o pagină în caiet.</p>
          <button class="btn-soft" type="button" data-action="open-manager">
            + Adaugă pagină
          </button>
        </div>`;
    }

    return `
      <div class="empty-page-cta">
        <p>Caietul din ${book.year} a fost închis cu drag la finalul anului. 🔒</p>
      </div>`;
  }

  function applyBottomCaption(el, caption) {
    if (!el) return;
    if (caption) {
      el.textContent = caption;
      el.title = caption;
      el.hidden = false;
    } else {
      el.textContent = "";
      el.hidden = true;
    }
  }

  function renderSpreadStatic(enterAnim = "") {
    const year = state.activeYear;
    if (!year) return;
    const book = getEffectiveBook(year);
    const total = getTotalSpreads(year);
    state.spreadIndex = Math.max(0, Math.min(state.spreadIndex, total - 1));

    bookShell.classList.remove("anim-spread-enter");

    if (state.spreadIndex === 0) {
      bookShell.hidden = true;
      closedCoverStage.hidden = false;
      renderClosedCover(book, "front", enterAnim);
      return;
    }

    if (state.spreadIndex === total - 1) {
      bookShell.hidden = true;
      closedCoverStage.hidden = false;
      renderClosedCover(book, "back", enterAnim);
      return;
    }

    closedCoverStage.hidden = true;
    bookShell.hidden = false;
    if (enterAnim === "spread-enter") {
      void bookShell.offsetWidth;
      bookShell.classList.add("anim-spread-enter");
    }

    bookShell.style.setProperty("--book-bg", book.bg);
    bookShell.style.setProperty("--book-shadow", book.shadow);

    const sides = getSpreadSides(year, state.spreadIndex);
    pageLeftEl.classList.toggle("is-full-image", sides.leftIsFullImage);
    pageRightEl.classList.toggle("is-full-image", sides.rightIsFullImage);
    pageLeftContent.innerHTML = sides.leftHtml;
    pageRightContent.innerHTML = sides.rightHtml;
    leftPageLabel.textContent = sides.leftLabel;
    rightPageLabel.textContent = sides.rightLabel;
    applyBottomCaption(leftPageCaption, sides.leftCaption);
    applyBottomCaption(rightPageCaption, sides.rightCaption);

    prevPageBtn.disabled = state.spreadIndex <= 0;
    nextPageBtn.disabled = state.spreadIndex >= total - 1;

    pageQuickEditBtn.hidden = book.locked;
    pageLockIcon.hidden = !book.locked;
  }

  function flipToSpread(targetSpread) {
    const year = state.activeYear;
    if (!year || state.isFlipping) return;
    const total = getTotalSpreads(year);
    if (targetSpread < 0 || targetSpread >= total || targetSpread === state.spreadIndex) return;

    const current = state.spreadIndex;
    const direction = targetSpread > current ? "next" : "prev";
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobileStack = window.matchMedia("(max-width: 680px)").matches;

    if (reducedMotion || isMobileStack) {
      state.spreadIndex = targetSpread;
      renderSpreadStatic();
      return;
    }

    // Cover <-> Spread transitions (front cover opening/closing & back cover closing/opening)
    const fromFrontCover = current === 0 && targetSpread === 1;
    const toFrontCover = current === 1 && targetSpread === 0;
    const toBackCover = current === total - 2 && targetSpread === total - 1;
    const fromBackCover = current === total - 1 && targetSpread === total - 2;

    if (fromFrontCover || fromBackCover) {
      const coverEl = document.getElementById("active-closed-cover");
      if (!coverEl) {
        state.spreadIndex = targetSpread;
        renderSpreadStatic("spread-enter");
        return;
      }
      state.isFlipping = true;
      coverEl.classList.add(fromFrontCover ? "anim-cover-flip-out" : "anim-back-flip-out");
      coverEl.addEventListener(
        "animationend",
        () => {
          state.spreadIndex = targetSpread;
          state.isFlipping = false;
          renderSpreadStatic("spread-enter");
        },
        { once: true },
      );
      return;
    }

    if (toFrontCover || toBackCover) {
      state.spreadIndex = targetSpread;
      renderSpreadStatic("anim-cover-enter");
      return;
    }

    state.isFlipping = true;
    const currentSides = getSpreadSides(year, current);
    const nextSides = getSpreadSides(year, targetSpread);

    const leaf = document.createElement("div");
    leaf.className = `flip-leaf dir-${direction}`;

    if (direction === "next") {
      pageRightEl.classList.toggle("is-full-image", nextSides.rightIsFullImage);
      pageRightContent.innerHTML = nextSides.rightHtml;
      rightPageLabel.textContent = nextSides.rightLabel;
      applyBottomCaption(rightPageCaption, nextSides.rightCaption);

      leaf.innerHTML = `
        <div class="flip-face flip-front ${currentSides.rightIsFullImage ? "is-full-image" : ""}">
          <div class="page-content-area">${currentSides.rightHtml}</div>
          <div class="page-bottom-bar" aria-hidden="true">
            <div class="page-icons-cluster">
              ${currentSides.rightCaption ? `<span class="page-caption-pill">${escapeHtml(currentSides.rightCaption)}</span>` : ""}
              <span class="page-num-label">${currentSides.rightLabel}</span>
            </div>
            <span class="page-arrow-btn">→</span>
          </div>
        </div>
        <div class="flip-face flip-back ${nextSides.leftIsFullImage ? "is-full-image" : ""}">
          <div class="page-content-area">${nextSides.leftHtml}</div>
          <div class="page-bottom-bar" aria-hidden="true">
            <span class="page-arrow-btn">←</span>
            <div class="page-icons-cluster">
              <span class="page-num-label">${nextSides.leftLabel}</span>
              ${nextSides.leftCaption ? `<span class="page-caption-pill">${escapeHtml(nextSides.leftCaption)}</span>` : ""}
            </div>
          </div>
        </div>`;
    } else {
      pageLeftEl.classList.toggle("is-full-image", nextSides.leftIsFullImage);
      pageLeftContent.innerHTML = nextSides.leftHtml;
      leftPageLabel.textContent = nextSides.leftLabel;
      applyBottomCaption(leftPageCaption, nextSides.leftCaption);

      leaf.innerHTML = `
        <div class="flip-face flip-front ${currentSides.leftIsFullImage ? "is-full-image" : ""}">
          <div class="page-content-area">${currentSides.leftHtml}</div>
          <div class="page-bottom-bar" aria-hidden="true">
            <span class="page-arrow-btn">←</span>
            <div class="page-icons-cluster">
              <span class="page-num-label">${currentSides.leftLabel}</span>
              ${currentSides.leftCaption ? `<span class="page-caption-pill">${escapeHtml(currentSides.leftCaption)}</span>` : ""}
            </div>
          </div>
        </div>
        <div class="flip-face flip-back ${nextSides.rightIsFullImage ? "is-full-image" : ""}">
          <div class="page-content-area">${nextSides.rightHtml}</div>
          <div class="page-bottom-bar" aria-hidden="true">
            <div class="page-icons-cluster">
              ${nextSides.rightCaption ? `<span class="page-caption-pill">${escapeHtml(nextSides.rightCaption)}</span>` : ""}
              <span class="page-num-label">${nextSides.rightLabel}</span>
            </div>
            <span class="page-arrow-btn">→</span>
          </div>
        </div>`;
    }

    flipLayer.innerHTML = "";
    flipLayer.appendChild(leaf);

    leaf.addEventListener(
      "animationend",
      () => {
        flipLayer.innerHTML = "";
        state.spreadIndex = targetSpread;
        state.isFlipping = false;
        renderSpreadStatic();
      },
      { once: true },
    );
  }

  // ======================================================
  // IMAGE & COVER MANAGER VIEW (ACTIVE CURRENT YEAR ONLY)
  // ======================================================
  function renderManager() {
    const year = state.activeYear;
    if (!year || isYearLocked(year)) return;
    const book = getEffectiveBook(year);
    const yearData = getUserYearData(year);
    const pages = yearData.pages || [];

    coverFrontPreview.innerHTML = renderCoverMarkup(book, "front");
    coverBackPreview.innerHTML = renderCoverMarkup(book, "back");
    coverTitleInput.value = yearData.customTitle || "";
    coverTitleInput.placeholder = state.books[year].title;
    resetFrontCoverBtn.hidden = !yearData.customCover;
    resetBackCoverBtn.hidden = !yearData.customBackCover;

    managerCount.textContent = `${pages.length} ${pages.length === 1 ? "pagină" : "pagini"} (pe lângă coperți)`;

    managerGrid.innerHTML = pages
      .map(
        (p, idx) => `
        <article class="manager-card" data-page-id="${escapeHtml(p.id)}">
          <div class="manager-thumb">
            ${
              p.src
                ? `<img src="${p.src}" alt="${escapeHtml(p.caption || `Pagina ${idx + 1}`)}" />`
                : `<div class="manager-thumb-empty">
                     <span>Pagină liberă</span>
                     <button class="btn-soft" type="button" data-upload-slot="${escapeHtml(p.id)}">
                       🖼️ Pune imagine
                     </button>
                   </div>`
            }
            <span class="manager-page-badge">Pag. ${idx + 1}</span>
          </div>
          <div class="manager-card-foot">
            <input
              class="caption-input"
              type="text"
              value="${escapeHtml(p.caption || "")}"
              placeholder="Titlul paginii..."
              aria-label="Titlul paginii ${idx + 1}"
              data-caption-id="${escapeHtml(p.id)}"
            />
            <div class="manager-card-controls">
              <div class="mini-ctrl-group">
                <button
                  class="mini-ctrl-btn"
                  type="button"
                  data-move="left"
                  data-id="${escapeHtml(p.id)}"
                  ${idx === 0 ? "disabled" : ""}
                  title="Mută mai devreme"
                  aria-label="Mută pagina înainte"
                >
                  ‹
                </button>
                <button
                  class="mini-ctrl-btn"
                  type="button"
                  data-move="right"
                  data-id="${escapeHtml(p.id)}"
                  ${idx === pages.length - 1 ? "disabled" : ""}
                  title="Mută mai târziu"
                  aria-label="Mută pagina după"
                >
                  ›
                </button>
                ${
                  p.src
                    ? `<button
                         class="mini-ctrl-btn"
                         type="button"
                         data-upload-slot="${escapeHtml(p.id)}"
                         title="Schimbă imaginea"
                         aria-label="Schimbă imaginea"
                       >
                         🖼️
                       </button>`
                    : ""
                }
              </div>
              <button
                class="mini-ctrl-btn danger"
                type="button"
                data-delete-id="${escapeHtml(p.id)}"
                title="Șterge pagina"
                aria-label="Șterge pagina"
              >
                🗑️
              </button>
            </div>
          </div>
        </article>`,
      )
      .join("");
  }

  // ======================================================
  // MODAL CONTROLS & FILE HANDLING
  // ======================================================
  function openBookModal(year, mode = "reader") {
    const book = getEffectiveBook(year);
    if (!book) return;

    // Never allow manager mode on closed years
    const safeMode = book.locked ? "reader" : mode;
    state.activeYear = year;
    state.modalMode = safeMode;
    state.spreadIndex = 0;
    state.isFlipping = false;
    flipLayer.innerHTML = "";

    updateModalHeaderAndMode();
    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function updateModalHeaderAndMode() {
    const book = getEffectiveBook(state.activeYear);
    if (!book) return;

    modalTitle.textContent = book.title;
    modalLockedPill.hidden = !book.locked;
    toggleModeBtn.hidden = book.locked;

    if (state.modalMode === "manager" && !book.locked) {
      modalKicker.textContent = `${book.year} · COPERȚI & PAGINI`;
      toggleModeBtn.textContent = "📖 Vezi sketchbook-ul";
      readerView.hidden = true;
      managerView.hidden = false;
      renderManager();
    } else {
      modalKicker.textContent = book.locked
        ? `${book.year} · ARHIVĂ SIGILATĂ`
        : `${book.year} · DIN COLECȚIE`;
      toggleModeBtn.textContent = "✏️ Coperți & pagini";
      managerView.hidden = true;
      readerView.hidden = false;
      renderSpreadStatic();
    }
  }

  function closeModal() {
    modalBackdrop.hidden = true;
    document.body.style.overflow = "";
    state.activeYear = null;
    state.isFlipping = false;
    state.pendingSlotId = null;
    flipLayer.innerHTML = "";
  }

  async function addFilesToCurrentYear(fileList) {
    if (isYearLocked(CURRENT_YEAR)) return;
    const files = Array.from(fileList || []).filter((f) => f.type.startsWith("image/"));
    if (files.length === 0) return;

    const yearData = { ...getUserYearData(CURRENT_YEAR) };
    const existing = [...(yearData.pages || [])];
    let lastTouchedIdx = existing.length - 1;

    for (const file of files) {
      const src = await readImageFile(file);
      const cleanName = file.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim();
      const emptyIdx = existing.findIndex((p) => !p.src);

      if (emptyIdx !== -1) {
        existing[emptyIdx] = {
          ...existing[emptyIdx],
          src,
          caption: cleanName || existing[emptyIdx].caption || `Pagina ${emptyIdx + 1}`,
          createdAt: formatDateRo(),
        };
        lastTouchedIdx = emptyIdx;
      } else {
        existing.push({
          id: `p-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          caption: cleanName || `Pagina ${existing.length + 1}`,
          createdAt: formatDateRo(),
          src,
        });
        lastTouchedIdx = existing.length - 1;
      }
    }

    yearData.pages = existing;
    state.userDataByYear[CURRENT_YEAR] = yearData;
    await saveYearDataToStorage(CURRENT_YEAR, yearData);

    renderCollection();
    if (state.activeYear === CURRENT_YEAR) {
      if (state.modalMode === "manager") {
        renderManager();
      } else {
        state.spreadIndex = 1 + Math.floor(Math.max(0, lastTouchedIdx) / 2);
        renderSpreadStatic();
      }
    }
  }

  async function setImageForSlot(slotId, fileList) {
    if (isYearLocked(CURRENT_YEAR) || !slotId) return;
    const file = Array.from(fileList || []).find((f) => f.type.startsWith("image/"));
    if (!file) return;

    const src = await readImageFile(file);
    const cleanName = file.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim();
    const yearData = { ...getUserYearData(CURRENT_YEAR) };
    const list = [...(yearData.pages || [])];
    const idx = list.findIndex((p) => p.id === slotId);
    if (idx === -1) return;

    list[idx] = {
      ...list[idx],
      src,
      caption: cleanName || list[idx].caption || `Pagina ${idx + 1}`,
      createdAt: formatDateRo(),
    };
    yearData.pages = list;
    state.userDataByYear[CURRENT_YEAR] = yearData;
    await saveYearDataToStorage(CURRENT_YEAR, yearData);

    renderCollection();
    if (state.activeYear === CURRENT_YEAR) {
      if (state.modalMode === "manager") {
        renderManager();
      } else {
        renderSpreadStatic();
      }
    }
  }

  async function addBlankPageToCurrentYear() {
    if (isYearLocked(CURRENT_YEAR)) return;
    const yearData = { ...getUserYearData(CURRENT_YEAR) };
    const existing = [...(yearData.pages || [])];
    existing.push({
      id: `p-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      caption: `Pagina ${existing.length + 1}`,
      createdAt: formatDateRo(),
      src: null,
    });
    yearData.pages = existing;
    state.userDataByYear[CURRENT_YEAR] = yearData;
    await saveYearDataToStorage(CURRENT_YEAR, yearData);
    renderCollection();
    renderManager();
  }

  async function setCustomCoverForCurrentYear(side, fileList) {
    if (isYearLocked(CURRENT_YEAR)) return;
    const file = Array.from(fileList || []).find((f) => f.type.startsWith("image/"));
    if (!file) return;

    const src = await readImageFile(file);
    const field = side === "back" ? "customBackCover" : "customCover";
    const yearData = { ...getUserYearData(CURRENT_YEAR), [field]: src };
    state.userDataByYear[CURRENT_YEAR] = yearData;
    await saveYearDataToStorage(CURRENT_YEAR, yearData);

    renderCollection();
    if (state.activeYear === CURRENT_YEAR && state.modalMode === "manager") {
      renderManager();
    }
  }

  async function resetCustomCoverForCurrentYear(side) {
    if (isYearLocked(CURRENT_YEAR)) return;
    const field = side === "back" ? "customBackCover" : "customCover";
    const yearData = { ...getUserYearData(CURRENT_YEAR), [field]: null };
    state.userDataByYear[CURRENT_YEAR] = yearData;
    await saveYearDataToStorage(CURRENT_YEAR, yearData);

    renderCollection();
    if (state.activeYear === CURRENT_YEAR && state.modalMode === "manager") {
      renderManager();
    }
  }

  async function mutateCurrentYearPages(mutator) {
    if (isYearLocked(CURRENT_YEAR)) return;
    const yearData = { ...getUserYearData(CURRENT_YEAR) };
    yearData.pages = mutator([...(yearData.pages || [])]);
    state.userDataByYear[CURRENT_YEAR] = yearData;
    await saveYearDataToStorage(CURRENT_YEAR, yearData);
    renderCollection();
    renderManager();
  }

  // ======================================================
  // EVENT LISTENERS
  // ======================================================
  yearFiltersEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-year]");
    if (!btn) return;
    const val = btn.dataset.year;
    state.filterYear = val === "all" ? "all" : Number(val);
    renderFilters();
    renderCollection();
  });

  viewStackBtn.addEventListener("click", () => {
    state.viewMode = "stack";
    viewStackBtn.classList.add("active");
    viewStackBtn.setAttribute("aria-pressed", "true");
    viewGridBtn.classList.remove("active");
    viewGridBtn.setAttribute("aria-pressed", "false");
    renderCollection();
  });

  viewGridBtn.addEventListener("click", () => {
    state.viewMode = "grid";
    viewGridBtn.classList.add("active");
    viewGridBtn.setAttribute("aria-pressed", "true");
    viewStackBtn.classList.remove("active");
    viewStackBtn.setAttribute("aria-pressed", "false");
    renderCollection();
  });

  collectionContainer.addEventListener("click", (e) => {
    const editBtn = e.target.closest("[data-edit-year]");
    if (editBtn) {
      e.stopPropagation();
      openBookModal(Number(editBtn.dataset.editYear), "manager");
      return;
    }

    const openTrigger = e.target.closest("[data-open-year]");
    if (openTrigger) {
      openBookModal(Number(openTrigger.dataset.openYear), "reader");
      return;
    }

    const stackItem = e.target.closest("[data-stack-year]");
    if (stackItem) {
      const clickedYear = Number(stackItem.dataset.stackYear);
      if (state.selectedStackYear === clickedYear) {
        openBookModal(clickedYear, "reader");
      } else {
        state.selectedStackYear = clickedYear;
        renderCollection();
      }
    }
  });

  collectionContainer.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const openTrigger = e.target.closest("[data-open-year]");
    if (openTrigger) {
      e.preventDefault();
      openBookModal(Number(openTrigger.dataset.openYear), "reader");
    }
  });

  openCurrentBtn.addEventListener("click", () => openBookModal(CURRENT_YEAR, "reader"));
  addPagesHeroBtn.addEventListener("click", () => openBookModal(CURRENT_YEAR, "manager"));

  closeModalBtn.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  toggleModeBtn.addEventListener("click", () => {
    if (!state.activeYear || isYearLocked(state.activeYear)) return;
    state.modalMode = state.modalMode === "reader" ? "manager" : "reader";
    updateModalHeaderAndMode();
  });

  prevPageBtn.addEventListener("click", () => flipToSpread(state.spreadIndex - 1));
  nextPageBtn.addEventListener("click", () => flipToSpread(state.spreadIndex + 1));

  pageQuickEditBtn.addEventListener("click", () => {
    if (!state.activeYear || isYearLocked(state.activeYear)) return;
    state.modalMode = "manager";
    updateModalHeaderAndMode();
  });

  readerView.addEventListener("click", (e) => {
    const coverNavBtn = e.target.closest("[data-cover-nav]");
    if (coverNavBtn) {
      const dir = coverNavBtn.dataset.coverNav;
      flipToSpread(dir === "next" ? state.spreadIndex + 1 : state.spreadIndex - 1);
      return;
    }

    const slotBtn = e.target.closest("[data-upload-slot]");
    if (slotBtn && state.activeYear && !isYearLocked(state.activeYear)) {
      state.pendingSlotId = slotBtn.dataset.uploadSlot;
      pageSlotFileInput.click();
      return;
    }

    if (e.target.closest('[data-action="open-manager"]')) {
      if (state.activeYear && !isYearLocked(state.activeYear)) {
        state.modalMode = "manager";
        updateModalHeaderAndMode();
      }
    }
  });

  // File upload triggers (pages, specific page slot, front & back covers)
  managerAddBlankBtn.addEventListener("click", addBlankPageToCurrentYear);
  managerAddBtn.addEventListener("click", () => fileInput.click());
  dropzone.addEventListener("click", () => fileInput.click());
  dropzone.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      fileInput.click();
    }
  });

  dropzone.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropzone.classList.add("is-dragover");
  });
  dropzone.addEventListener("dragleave", () => dropzone.classList.remove("is-dragover"));
  dropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    dropzone.classList.remove("is-dragover");
    addFilesToCurrentYear(e.dataTransfer?.files);
  });

  fileInput.addEventListener("change", () => {
    addFilesToCurrentYear(fileInput.files);
    fileInput.value = "";
  });

  pageSlotFileInput.addEventListener("change", () => {
    const slotId = state.pendingSlotId;
    state.pendingSlotId = null;
    setImageForSlot(slotId, pageSlotFileInput.files);
    pageSlotFileInput.value = "";
  });

  uploadFrontCoverBtn.addEventListener("click", () => coverFrontFileInput.click());
  coverFrontFileInput.addEventListener("change", () => {
    setCustomCoverForCurrentYear("front", coverFrontFileInput.files);
    coverFrontFileInput.value = "";
  });
  resetFrontCoverBtn.addEventListener("click", () => resetCustomCoverForCurrentYear("front"));

  uploadBackCoverBtn.addEventListener("click", () => coverBackFileInput.click());
  coverBackFileInput.addEventListener("change", () => {
    setCustomCoverForCurrentYear("back", coverBackFileInput.files);
    coverBackFileInput.value = "";
  });
  resetBackCoverBtn.addEventListener("click", () => resetCustomCoverForCurrentYear("back"));

  coverTitleInput.addEventListener("input", () => {
    if (isYearLocked(CURRENT_YEAR)) return;
    const yearData = { ...getUserYearData(CURRENT_YEAR), customTitle: coverTitleInput.value };
    state.userDataByYear[CURRENT_YEAR] = yearData;
    saveYearDataToStorage(CURRENT_YEAR, yearData);
    const effective = getEffectiveBook(CURRENT_YEAR);
    modalTitle.textContent = effective.title;
    coverFrontPreview.innerHTML = renderCoverMarkup(effective, "front");
    renderCollection();
  });

  // Manager card interactions
  managerGrid.addEventListener("input", (e) => {
    const input = e.target.closest("[data-caption-id]");
    if (!input || isYearLocked(CURRENT_YEAR)) return;
    const id = input.dataset.captionId;
    const yearData = { ...getUserYearData(CURRENT_YEAR) };
    const list = yearData.pages || [];
    const target = list.find((p) => p.id === id);
    if (target) {
      target.caption = input.value;
      state.userDataByYear[CURRENT_YEAR] = yearData;
      saveYearDataToStorage(CURRENT_YEAR, yearData);
    }
  });

  managerGrid.addEventListener("click", (e) => {
    const slotBtn = e.target.closest("[data-upload-slot]");
    if (slotBtn) {
      state.pendingSlotId = slotBtn.dataset.uploadSlot;
      pageSlotFileInput.click();
      return;
    }

    const delBtn = e.target.closest("[data-delete-id]");
    if (delBtn) {
      const id = delBtn.dataset.deleteId;
      mutateCurrentYearPages((list) => list.filter((p) => p.id !== id));
      return;
    }

    const moveBtn = e.target.closest("[data-move]");
    if (moveBtn) {
      const id = moveBtn.dataset.id;
      const dir = moveBtn.dataset.move;
      mutateCurrentYearPages((list) => {
        const idx = list.findIndex((p) => p.id === id);
        if (idx < 0) return list;
        const swapIdx = dir === "left" ? idx - 1 : idx + 1;
        if (swapIdx < 0 || swapIdx >= list.length) return list;
        const copy = [...list];
        [copy[idx], copy[swapIdx]] = [copy[swapIdx], copy[idx]];
        return copy;
      });
    }
  });

  // Keyboard shortcuts when modal is open
  document.addEventListener("keydown", (e) => {
    if (modalBackdrop.hidden) return;
    if (e.key === "Escape") {
      closeModal();
      return;
    }
    if (state.modalMode === "reader" && e.target.tagName !== "INPUT") {
      if (e.key === "ArrowRight") flipToSpread(state.spreadIndex + 1);
      if (e.key === "ArrowLeft") flipToSpread(state.spreadIndex - 1);
    }
  });

  // ======================================================
  // INITIALIZATION
  // ======================================================
  async function init() {
    heroCurrentYearEl.textContent = CURRENT_YEAR;
    ruleCurrentYearEl.textContent = CURRENT_YEAR;

    for (const y of state.years) {
      state.books[y] = buildBookMeta(y);
    }
    state.userDataByYear = await loadAllDataFromStorage();

    if (!state.userDataByYear[CURRENT_YEAR]) {
      state.userDataByYear[CURRENT_YEAR] = {
        pages: createInitialDefaultPages(),
        customCover: null,
        customBackCover: null,
        customTitle: "",
      };
    }

    renderFilters();
    renderCollection();
  }

  init();
})();
