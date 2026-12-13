/* ==========================================================================
   PH1003 — Ôn Tập Lý Thuyết Vật Lý 1 (170 Câu) | App Controller
   100% Offline (file:// friendly, KaTeX Local, zero external CDN)
   Tác giả: Heavietnam
   ========================================================================== */
(function () {
  "use strict";

  const THEME_KEY = "vl1_ph1003_theme_v2";
  const PRACTICE_KEY = "vl1_ph1003_practice_v2";
  const CHAPTERS = [4, 5, 6, 7, 8];
  const QTYPES = ["concept_tf", "qualitative", "formula_id", "graph_dir"];
  const LETTERS = ["A", "B", "C", "D"];

  const EXAM_PRESETS = {
    20: {
      count: 20,
      minutes: 25,
      label: "20 câu (Chuẩn L.O.1 • 25p)",
      dist: { 4: 2, 5: 5, 6: 4, 7: 3, 8: 6 },
      note: "Hệ thống bốc ngẫu nhiên phân tầng chuẩn đề thật: Ch.4 (2) • Ch.5 (5) • Ch.6 (4) • Ch.7 (3) • Ch.8 (6)."
    },
    40: {
      count: 40,
      minutes: 45,
      label: "40 câu (Tổng hợp • 45p)",
      dist: { 4: 3, 5: 11, 6: 9, 7: 5, 8: 12 },
      note: "Hệ thống bốc ngẫu nhiên phân tầng tổng hợp 40 câu: Ch.4 (3) • Ch.5 (11) • Ch.6 (9) • Ch.7 (5) • Ch.8 (12)."
    },
    60: {
      count: 60,
      minutes: 60,
      label: "60 câu (Cày sâu • 60p)",
      dist: { 4: 9, 5: 14, 6: 12, 7: 11, 8: 14 },
      note: "Hệ thống bốc ngẫu nhiên phân tầng phủ đều cả 5 chương: Ch.4 (9) • Ch.5 (14) • Ch.6 (12) • Ch.7 (11) • Ch.8 (14)."
    }
  };

  const DEFAULT_META = {
    chapters: {
      4: { name: "Chương 4: Chất khí & Thuyết ĐHPT", short: "Ch. 4: Chất khí" },
      5: { name: "Chương 5: Các nguyên lý Nhiệt động lực học", short: "Ch. 5: NĐLH" },
      6: { name: "Chương 6: Điện trường tĩnh", short: "Ch. 6: Điện trường" },
      7: { name: "Chương 7: Vật dẫn, Điện môi & Tụ điện", short: "Ch. 7: Vật dẫn – Tụ" },
      8: { name: "Chương 8: Từ trường tĩnh & Hiệu ứng Hall", short: "Ch. 8: Từ trường" }
    },
    qTypeLabels: {
      concept_tf: "Phát biểu Đúng / Sai",
      qualitative: "Suy luận Định tính",
      formula_id: "Nhận diện Công thức",
      graph_dir: "Đồ thị & Quy tắc Chiều"
    }
  };

  const META = (function () {
    const src = window.VL1_META || {};
    return {
      chapters: Object.assign({}, DEFAULT_META.chapters, src.chapters || {}),
      qTypeLabels: Object.assign({}, DEFAULT_META.qTypeLabels, src.qTypeLabels || {})
    };
  })();

  // --------------------------------------------------------------------------
  // Application State
  // --------------------------------------------------------------------------
  const state = {
    bank: [],
    bankById: new Map(),
    activeTab: "practice", // "practice" | "exam" | "browse"

    // Tab 1: Practice (persisted)
    practice: {
      answers: {}, // { [qId]: { selected: number|null, graded: boolean, revealed: boolean } }
      bookmarks: new Set(),
      instantCheck: true,
      orderIds: [],
      shuffled: false,
      chapter: "all",
      status: "all",
      currentQId: null,
      pinnedQId: null
    },

    // Tab 2: Exam
    exam: {
      presetKey: 20,
      shuffleOptions: true,
      status: "idle", // "idle" | "running" | "graded"
      modeTitle: "",
      items: [],
      timeLimitSec: 25 * 60,
      remainingSec: 25 * 60,
      elapsedSec: 0,
      timerHandle: null,
      allExpOpen: false
    },

    // Tab 3: Browse
    browse: {
      query: "",
      chapter: "all",
      typeFilter: "all",
      showAnswers: true,
      picked: {}, // { [qId]: number }
      expOpen: {}, // { [qId]: boolean }
      observer: null,
      searchTimer: null
    },

    // Drawer & Modal
    drawerOpen: false,
    drawerTab: "rules", // "rules" | "traps34" | "matrices"
    drawerTrapCh: "all",
    modalOpen: false
  };

  const dom = {};

  // --------------------------------------------------------------------------
  // Utilities
  // --------------------------------------------------------------------------
  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function stripToSearchable(str) {
    const plain = String(str || "")
      .replace(/<[^>]*>/g, " ")
      .replace(/\\[a-zA-Z]+/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
    const folded = plain
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d");
    return plain + " " + folded;
  }

  function foldQuery(q) {
    return String(q || "")
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d");
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function formatMMSS(totalSec) {
    const s = Math.max(0, Math.floor(totalSec));
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return String(m).padStart(2, "0") + ":" + String(sec).padStart(2, "0");
  }

  function renderMathIn(el) {
    if (!el || typeof window.renderMathInElement !== "function") return;
    try {
      window.renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false },
          { left: "\\(", right: "\\)", display: false },
          { left: "\\[", right: "\\]", display: true }
        ],
        throwOnError: false,
        strict: false,
        ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code"]
      });
    } catch (_) {
      // Fail gracefully without interrupting UI
    }
  }

  function showToast(msg, isWarn) {
    if (!dom.toastContainer) return;
    const node = document.createElement("div");
    node.className = "toast" + (isWarn ? " is-warn" : "");
    node.textContent = msg;
    dom.toastContainer.appendChild(node);
    setTimeout(function () {
      if (node.parentNode) node.parentNode.removeChild(node);
    }, 2600);
  }

  function hasPositionalOption(options) {
    const pattern = /(cả\s*(ba|3|hai|2)\s*(đáp án|phương án|ý|câu|phát biểu)|tất cả\s*(đều|các\s*(đáp án|phương án))|cả\s*[abcd]\s*(và|,)\s*[abcd]|đáp án\s*[abcd]\s*(và|,)|phát biểu\s*[abcd]\s*(và|,))/i;
    return options.some(function (opt) { return pattern.test(opt); });
  }

  // Synchronizes A/B/C/D option letter references inside explanations when options are shuffled
  function remapExplanationLetters(html, perm) {
    if (!html || !perm || perm.length !== 4) return html || "";
    if (perm[0] === 0 && perm[1] === 1 && perm[2] === 2 && perm[3] === 3) return html;

    const inv = {};
    for (let dispIdx = 0; dispIdx < perm.length; dispIdx++) {
      inv[LETTERS[perm[dispIdx]]] = LETTERS[dispIdx];
    }
    const mapL = function (ch) { return inv[ch] || ch; };

    // Protect math blocks ($$...$$, $...$) and HTML tags (<...>)
    const tokens = [];
    let masked = String(html).replace(/\$\$[\s\S]*?\$\$|\$[^$\n]+?\$|<[^>]+>/g, function (m) {
      const id = tokens.length;
      tokens.push(m);
      return "\uE000" + id + "\uE001";
    });

    // 1) Remap phrases like "Phương án A", "Đáp án B và C", "Ý A (..), B (..)"
    masked = masked.replace(
      /(Phương án|Đáp án|Lựa chọn|Chọn|Bẫy|Ý)\s+([A-D])((?:\s*\([^)]{0,45}\))?(?:\s*(?:,|và|hoặc|\/)\s*[A-D](?:\s*\([^)]{0,45}\))?)*)(?=\s|$|[.,;:()—–\-])/g,
      function (_, prefix, first, rest) {
        const mappedFirst = mapL(first);
        const mappedRest = (rest || "").replace(/(,\s*|và\s+|hoặc\s+|\/\s*)([A-D])(?=\s|$|[.,;:()—–\-])/g, function (__, sep, ch) {
          return sep + mapL(ch);
        });
        return prefix + " " + mappedFirst + mappedRest;
      }
    );

    // 2) Remap standalone "A sai" / "B đúng"
    masked = masked.replace(/(^|[.!?;:—–]\s+)([A-D])(\s+(?:sai|đúng)\b)/g, function (_, lead, ch, tail) {
      return lead + mapL(ch) + tail;
    });

    return masked.replace(/\uE000(\d+)\uE001/g, function (_, id) {
      return tokens[Number(id)];
    });
  }

  const ICONS = {
    book: "<svg class=\"ui-ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20\"/></svg>",
    sun: "<svg class=\"ui-ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41\"/></svg>",
    moon: "<svg class=\"ui-ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z\"/></svg>",
    lock: "<svg class=\"ui-ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\"/><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"/></svg>",
    eye: "<svg class=\"ui-ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/></svg>",
    star: "<svg class=\"ui-ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><polygon points=\"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2\"/></svg>",
    starFilled: "<svg class=\"ui-ico is-filled\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><polygon points=\"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2\"/></svg>",
    check: "<svg class=\"ui-ico ui-ico-sm\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M20 6 9 17l-5-5\"/></svg>",
    x: "<svg class=\"ui-ico ui-ico-sm\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M18 6 6 18M6 6l12 12\"/></svg>",
    chevUp: "<svg class=\"ui-ico ui-ico-sm\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m18 15-6-6-6 6\"/></svg>",
    chevDown: "<svg class=\"ui-ico ui-ico-sm\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m6 9 6 6 6-6\"/></svg>"
  };

  function buildExplanationHtml(q, perm) {
    const exp = q.explanation || {};
    const isTrap = q.isTrap || q.difficulty === "boss";
    let html = "<div class=\"explanation-box\">";
    html += "<div class=\"exp-head\">";
    html += "<span class=\"exp-title\">" + ICONS.book + " Giải thích chi tiết";
    if (isTrap) html += " <span class=\"pill pill-amber pill-compact\">Bẫy L.O.1</span>";
    html += "</span>";
    html += "<span class=\"exp-source-pill\">" + escapeHtml(q.sourceLabel) + "</span>";
    html += "</div>";

    html += "<div class=\"exp-tiers\">";
    if (exp.core) {
      html += "<div class=\"exp-tier tier-core\">" + remapExplanationLetters(exp.core, perm) + "</div>";
    }
    if (exp.shortcut) {
      html += "<div class=\"exp-tier tier-shortcut\">" + remapExplanationLetters(exp.shortcut, perm) + "</div>";
    }
    if (exp.trapAnalysis) {
      html += "<div class=\"exp-tier tier-trap\">" + remapExplanationLetters(exp.trapAnalysis, perm) + "</div>";
    }
    html += "</div></div>";
    return html;
  }

  // --------------------------------------------------------------------------
  // Bank Normalization & Persistence
  // --------------------------------------------------------------------------
  function normalizeBank(rawList) {
    const list = Array.isArray(rawList) ? rawList : [];
    const seen = new Set();
    const out = [];

    for (let i = 0; i < list.length; i++) {
      const q = list[i];
      if (!q || typeof q !== "object") continue;
      const id = String(q.id || ("q-" + (i + 1))).trim();
      if (seen.has(id)) continue;

      const ch = Number(q.chapter);
      if (!CHAPTERS.includes(ch)) continue;

      const options = Array.isArray(q.options) ? q.options.map(function (o) { return String(o == null ? "" : o); }) : [];
      if (options.length < 2) continue;

      const ansIdx = Number(q.answer);
      const validAns = Number.isInteger(ansIdx) && ansIdx >= 0 && ansIdx < options.length ? ansIdx : 0;

      const expObj = {
        core: q.explanation && q.explanation.core ? String(q.explanation.core) : "",
        shortcut: q.explanation && q.explanation.shortcut ? String(q.explanation.shortcut) : "",
        trapAnalysis: q.explanation && q.explanation.trapAnalysis ? String(q.explanation.trapAnalysis) : ""
      };

      const svgStr = typeof q.svg === "string" && q.svg.trim().length > 0 ? q.svg.trim() : null;
      const num = out.length + 1;
      const topic = String(q.topic || META.chapters[ch].short);
      const sourceLabel = String(q.sourceLabel || "Ngân hàng PH1003");
      const qType = QTYPES.includes(q.qType) ? q.qType : "concept_tf";

      const searchBlob = stripToSearchable([
        "câu " + num,
        id,
        META.chapters[ch].name,
        topic,
        sourceLabel,
        q.stem,
        options.join(" "),
        expObj.core,
        expObj.shortcut
      ].join(" "));

      seen.add(id);
      out.push({
        num: num,
        id: id,
        chapter: ch,
        topic: topic,
        qType: qType,
        sourceType: String(q.sourceType || "deep_research"),
        sourceLabel: sourceLabel,
        difficulty: String(q.difficulty || "medium"),
        isTrap: Boolean(q.isTrap),
        stem: String(q.stem || ""),
        svg: svgStr,
        options: options,
        answer: validAns,
        explanation: expObj,
        searchBlob: searchBlob
      });
    }
    return out;
  }

  function loadPracticeState() {
    const defaultOrder = state.bank.map(function (q) { return q.id; });
    state.practice.orderIds = defaultOrder;
    state.practice.currentQId = defaultOrder[0] || null;

    try {
      const raw = localStorage.getItem(PRACTICE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return;

      if (parsed.answers && typeof parsed.answers === "object") {
        const cleanAnswers = {};
        Object.keys(parsed.answers).forEach(function (id) {
          if (!state.bankById.has(id)) return;
          const a = parsed.answers[id];
          if (!a || typeof a !== "object") return;
          cleanAnswers[id] = {
            selected: typeof a.selected === "number" ? a.selected : null,
            graded: Boolean(a.graded),
            revealed: Boolean(a.revealed)
          };
        });
        state.practice.answers = cleanAnswers;
      }

      if (Array.isArray(parsed.bookmarks)) {
        state.practice.bookmarks = new Set(parsed.bookmarks.filter(function (id) { return state.bankById.has(id); }));
      }

      if (typeof parsed.instantCheck === "boolean") {
        state.practice.instantCheck = parsed.instantCheck;
      }

      if (Array.isArray(parsed.orderIds) && parsed.orderIds.length === state.bank.length) {
        const validSet = new Set(parsed.orderIds.filter(function (id) { return state.bankById.has(id); }));
        if (validSet.size === state.bank.length) {
          state.practice.orderIds = parsed.orderIds.slice();
          state.practice.shuffled = Boolean(parsed.shuffled);
        }
      }

      if (parsed.currentQId && state.bankById.has(parsed.currentQId)) {
        state.practice.currentQId = parsed.currentQId;
      }
    } catch (_) {
      // Ignore malformed storage
    }
  }

  function savePracticeState() {
    try {
      const payload = {
        answers: state.practice.answers,
        bookmarks: Array.from(state.practice.bookmarks),
        instantCheck: state.practice.instantCheck,
        orderIds: state.practice.orderIds,
        shuffled: state.practice.shuffled,
        currentQId: state.practice.currentQId
      };
      localStorage.setItem(PRACTICE_KEY, JSON.stringify(payload));
    } catch (_) {
      // Ignore private browsing quota limits
    }
  }

  // --------------------------------------------------------------------------
  // Theme, Modal, Drawer & Tab Switching
  // --------------------------------------------------------------------------
  function syncThemeUi() {
    const isDark = document.documentElement.classList.contains("dark");
    if (dom.themeIcon) dom.themeIcon.innerHTML = isDark ? ICONS.sun : ICONS.moon;
    if (dom.themeLabel) dom.themeLabel.textContent = isDark ? "Nền sáng" : "Nền tối";
  }

  function toggleTheme() {
    const nextDark = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem(THEME_KEY, nextDark ? "dark" : "light");
    } catch (_) { /* ignore */ }
    syncThemeUi();
  }

  function isExamRunning() {
    return state.exam.status === "running";
  }

  function syncQuickRefLock() {
    if (!dom.quickrefBtn) return;
    const locked = isExamRunning();
    dom.quickrefBtn.disabled = locked;
    dom.quickrefBtn.classList.toggle("is-locked", locked);
    if (locked) {
      dom.quickrefBtn.innerHTML = ICONS.lock + "<span>Phòng thi</span>";
      dom.quickrefBtn.title = "Ngăn tra cứu 34 Bẫy tự động khóa trong lúc đang làm bài thi thử.";
      closeDrawer();
    } else {
      dom.quickrefBtn.innerHTML = ICONS.book + "<span>34 Bẫy</span>";
      dom.quickrefBtn.title = "Mở ngăn tra cứu Quy ước PH1003, 34 Bẫy L.O.1 và Công thức lõi";
    }
  }

  function openModal(title, bodyHtml, actions) {
    state.modalOpen = true;
    dom.modalTitle.textContent = title;
    dom.modalBody.innerHTML = bodyHtml;
    dom.modalActions.innerHTML = "";
    actions.forEach(function (act) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn " + (act.className || "");
      btn.textContent = act.label;
      btn.addEventListener("click", function () {
        closeModal();
        if (typeof act.onClick === "function") act.onClick();
      });
      dom.modalActions.appendChild(btn);
    });
    dom.modalBackdrop.classList.remove("hidden");
  }

  function closeModal() {
    state.modalOpen = false;
    dom.modalBackdrop.classList.add("hidden");
  }

  function openDrawer(tab) {
    if (isExamRunning()) {
      showToast("Ngăn tra cứu 34 Bẫy bị khóa trong khi đang làm Thi thử!", true);
      return;
    }
    if (tab) state.drawerTab = tab;
    state.drawerOpen = true;
    dom.drawerBackdrop.classList.remove("hidden");
    dom.quickrefDrawer.classList.add("is-open");
    dom.quickrefDrawer.setAttribute("aria-hidden", "false");
    renderDrawerContent();
  }

  function closeDrawer() {
    state.drawerOpen = false;
    dom.drawerBackdrop.classList.add("hidden");
    dom.quickrefDrawer.classList.remove("is-open");
    dom.quickrefDrawer.setAttribute("aria-hidden", "true");
  }

  function renderDrawerContent() {
    document.querySelectorAll(".drawer-tab[data-drawer-tab]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-drawer-tab") === state.drawerTab);
    });

    const cs = window.VL1_CHEATSHEET;
    if (!cs) {
      dom.drawerBody.innerHTML = "<div class=\"empty-box\"><h3>Chưa nạp dữ liệu tra cứu</h3><p>Kiểm tra tệp data/cheatsheet_theory.js.</p></div>";
      return;
    }

    let html = "";
    if (state.drawerTab === "rules") {
      (cs.conventions || []).forEach(function (c) {
        html += "<div class=\"ref-block is-rose\">";
        html += "<div style=\"margin-bottom:6px;\"><span class=\"pill pill-bad\" style=\"font-size:11px;padding:2px 8px;\">" + escapeHtml(c.badge) + "</span></div>";
        html += "<h3>" + c.title + "</h3>";
        if (c.formula) html += "<div>" + c.formula + "</div>";
        html += "<ul>" + (c.points || []).map(function (p) { return "<li>" + p + "</li>"; }).join("") + "</ul>";
        html += "</div>";
      });

      (cs.signTreeAndGraphs || []).forEach(function (blk) {
        html += "<div class=\"ref-block\">";
        html += "<h3>" + blk.title + "</h3>";
        html += "<ul>" + (blk.items || []).map(function (it) { return "<li>" + it + "</li>"; }).join("") + "</ul>";
        html += "</div>";
      });

      (cs.handRules || []).forEach(function (blk) {
        html += "<div class=\"ref-block is-emerald\">";
        html += "<h3>" + blk.title + "</h3>";
        html += "<ul>" + (blk.items || []).map(function (it) { return "<li>" + it + "</li>"; }).join("") + "</ul>";
        html += "</div>";
      });
    } else if (state.drawerTab === "traps34") {
      const traps = cs.traps34 || [];
      const activeCh = state.drawerTrapCh;
      html += "<div class=\"drawer-chip-row\">";
      html += "<button type=\"button\" class=\"drawer-filter-chip" + (activeCh === "all" ? " is-active" : "") + "\" data-trap-ch=\"all\">Tất cả (" + traps.length + ")</button>";
      CHAPTERS.forEach(function (ch) {
        const cnt = traps.filter(function (t) { return t.ch === ch; }).length;
        html += "<button type=\"button\" class=\"drawer-filter-chip" + (String(activeCh) === String(ch) ? " is-active" : "") + "\" data-trap-ch=\"" + ch + "\">Ch. " + ch + " (" + cnt + ")</button>";
      });
      html += "</div>";

      const filtered = activeCh === "all"
        ? traps
        : traps.filter(function (t) { return String(t.ch) === String(activeCh); });

      filtered.forEach(function (t) {
        html += "<div class=\"trap-item\">";
        html += "<div class=\"trap-item-head\"><span class=\"pill pill-bad\" style=\"font-size:11.5px;padding:2px 8px;\">Bẫy #" + t.num + " &bull; Ch." + t.ch + "</span><span>" + t.title + "</span></div>";
        html += "<div>" + t.detail + "</div>";
        html += "</div>";
      });
    } else if (state.drawerTab === "matrices") {
      (cs.matrices || []).forEach(function (m) {
        html += "<div class=\"matrix-card\">";
        html += "<h3>" + m.title + "</h3>";
        html += "<div class=\"table-scroll\"><table class=\"ref-table\"><thead><tr>";
        (m.headers || []).forEach(function (h) { html += "<th>" + h + "</th>"; });
        html += "</tr></thead><tbody>";
        (m.rows || []).forEach(function (row) {
          html += "<tr>";
          row.forEach(function (cell, idx) {
            html += "<td>" + (idx === 0 ? "<strong>" + cell + "</strong>" : cell) + "</td>";
          });
          html += "</tr>";
        });
        html += "</tbody></table></div></div>";
      });
    }

    dom.drawerBody.innerHTML = html;
    renderMathIn(dom.drawerBody);

    dom.drawerBody.querySelectorAll("[data-trap-ch]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.drawerTrapCh = btn.getAttribute("data-trap-ch");
        renderDrawerContent();
      });
    });
  }

  function switchTab(nextTab) {
    if (nextTab === state.activeTab) return;

    const performSwitch = function () {
      state.activeTab = nextTab;
      if (window.location.hash !== "#" + nextTab) {
        try { history.replaceState(null, "", "#" + nextTab); } catch (_) { /* file:// safe */ }
      }

      document.querySelectorAll(".tab-pill[data-tab]").forEach(function (btn) {
        const active = btn.getAttribute("data-tab") === nextTab;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
      });

      dom.panelPractice.classList.toggle("hidden", nextTab !== "practice");
      dom.panelExam.classList.toggle("hidden", nextTab !== "exam");
      dom.panelBrowse.classList.toggle("hidden", nextTab !== "browse");

      if (nextTab === "practice") {
        renderPracticeAll();
      } else if (nextTab === "exam") {
        syncExamViews();
      } else if (nextTab === "browse") {
        renderBrowseList();
      }

      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    if (isExamRunning() && nextTab !== "exam") {
      openModal(
        "Rời phòng thi thử?",
        "<p>Bạn đang trong phiên <strong>Thi thử có bấm giờ</strong> và chưa nộp bài. Chuyển sang tab khác sẽ <strong>huỷ bài thi hiện tại</strong>.</p>",
        [
          { label: "Ở lại phòng thi", className: "btn-primary" },
          {
            label: "Huỷ đề & Chuyển tab",
            className: "btn-rose",
            onClick: function () {
              resetExamToIdle();
              performSwitch();
            }
          }
        ]
      );
      return;
    }

    performSwitch();
  }

  // ==========================================================================
  // TAB 1: LUYỆN TẬP (170 CÂU)
  // ==========================================================================
  function getPracticeAnswer(qId) {
    return state.practice.answers[qId] || { selected: null, graded: false, revealed: false };
  }

  function matchesPracticeFilter(q) {
    const p = state.practice;
    if (p.chapter !== "all" && String(q.chapter) !== String(p.chapter)) return false;

    const rec = getPracticeAnswer(q.id);
    const s = p.status;
    if (s === "all") return true;
    if (s === "unanswered") return rec.selected === null && !rec.graded;
    if (s === "wrong") return rec.graded && rec.selected !== null && rec.selected !== q.answer;
    if (s === "correct") return rec.graded && rec.selected === q.answer;
    if (s === "marked") return p.bookmarks.has(q.id);
    if (s === "trap") return q.isTrap || q.difficulty === "boss";
    if (s === "svg") return Boolean(q.svg);
    if (s.indexOf("qtype:") === 0) return q.qType === s.slice(6);
    return true;
  }

  function getFilteredPracticeList() {
    const list = [];
    const seen = new Set();
    const pinned = state.practice.pinnedQId;

    state.practice.orderIds.forEach(function (id) {
      const q = state.bankById.get(id);
      if (!q) return;
      if (matchesPracticeFilter(q) || (pinned && id === pinned)) {
        list.push(q);
        seen.add(id);
      }
    });

    if (pinned && !seen.has(pinned) && state.bankById.has(pinned)) {
      list.unshift(state.bankById.get(pinned));
    }
    return list;
  }

  function renderPracticeBanner() {
    const total = state.bank.length;
    let done = 0;
    let correct = 0;
    let wrong = 0;

    state.bank.forEach(function (q) {
      const rec = state.practice.answers[q.id];
      if (!rec) return;
      if (rec.selected !== null) done += 1;
      if (rec.graded && rec.selected !== null) {
        if (rec.selected === q.answer) correct += 1;
        else wrong += 1;
      }
    });

    const marked = state.practice.bookmarks.size;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;

    dom.statDone.textContent = String(done);
    dom.statTotal.textContent = "/" + total;
    dom.statCorrect.textContent = String(correct);
    dom.statWrong.textContent = String(wrong);
    dom.statMarked.textContent = String(marked);
    dom.progressPct.textContent = pct + "%";
    dom.progressFill.style.width = pct + "%";
    if (dom.progressAria) dom.progressAria.setAttribute("aria-valuenow", String(pct));

    if (dom.btnShuffle) {
      dom.btnShuffle.classList.toggle("is-shuffled", state.practice.shuffled);
    }
  }

  function renderPracticeAll() {
    renderPracticeBanner();

    const filtered = getFilteredPracticeList();
    dom.navFilteredCount.textContent = filtered.length + " câu";

    if (filtered.length === 0) {
      state.practice.currentQId = null;
      dom.practiceCard.innerHTML =
        "<div class=\"empty-box\">" +
        "<h3>Không có câu hỏi nào phù hợp bộ lọc</h3>" +
        "<p>Thử chọn chương khác hoặc quay về hiển thị toàn bộ 170 câu lý thuyết PH1003.</p>" +
        "<button type=\"button\" id=\"btn-clear-practice-filter\" class=\"btn btn-primary\">Xem tất cả 170 câu</button>" +
        "</div>";
      dom.practiceGrid.innerHTML = "<div class=\"q-grid-empty\">0 câu khớp bộ lọc</div>";

      const clearBtn = document.getElementById("btn-clear-practice-filter");
      if (clearBtn) {
        clearBtn.addEventListener("click", function () {
          state.practice.chapter = "all";
          state.practice.status = "all";
          state.practice.pinnedQId = null;
          dom.practiceChSelect.value = "all";
          dom.practiceStatusSelect.value = "all";
          renderPracticeAll();
        });
      }
      return;
    }

    // Ensure currentQId points to a valid question in filtered list
    let curPos = filtered.findIndex(function (q) { return q.id === state.practice.currentQId; });
    if (curPos === -1) {
      curPos = 0;
      state.practice.currentQId = filtered[0].id;
    }

    const q = filtered[curPos];
    renderPracticeCard(q, curPos, filtered.length);
    renderPracticeGrid(filtered, q.id);
    savePracticeState();
  }

  function renderPracticeCard(q, pos, totalFiltered) {
    const rec = getPracticeAnswer(q.id);
    const isMarked = state.practice.bookmarks.has(q.id);
    const showResult = rec.graded || rec.revealed;
    const hasSelected = rec.selected !== null;
    const isRight = rec.graded && hasSelected && rec.selected === q.answer;
    const isWrong = rec.graded && hasSelected && rec.selected !== q.answer;

    let html = "";

    // Header Row
    html += "<div class=\"q-header\">";
    html += "<div class=\"q-pills\">";
    html += "<span class=\"pill pill-blue\">Câu " + q.num + " (" + (pos + 1) + "/" + totalFiltered + ")</span>";
    html += "<span class=\"pill pill-slate\">" + escapeHtml(META.chapters[q.chapter].short) + " &bull; " + escapeHtml(META.qTypeLabels[q.qType]) + "</span>";
    if (isRight) {
      html += "<span class=\"pill pill-ok\">" + ICONS.check + " Chính xác</span>";
    } else if (isWrong) {
      html += "<span class=\"pill pill-bad\">" + ICONS.x + " Chưa đúng</span>";
    }
    html += "</div>";
    html += "<button type=\"button\" id=\"btn-q-bookmark\" class=\"btn-bookmark" + (isMarked ? " is-marked" : "") + "\" title=\"Đánh dấu xem lại (Phím F)\">" + (isMarked ? ICONS.starFilled : ICONS.star) + "<span>Đánh dấu</span></button>";
    html += "</div>";

    // Question Stem
    html += "<div id=\"q-text\" class=\"q-stem\">" + q.stem + "</div>";

    // SVG Diagram
    if (q.svg) {
      html += "<div class=\"svg-diagram-box\">" + q.svg + "</div>";
    }

    // 4 Stacked Options
    html += "<div class=\"options-stack\" role=\"radiogroup\" aria-label=\"Các phương án trả lời\">";
    q.options.forEach(function (optText, idx) {
      let cls = "option-btn";
      let statusHtml = "";

      if (showResult) {
        if (idx === q.answer) {
          cls += " is-correct";
          statusHtml = "<span class=\"opt-status\">" + ICONS.check + " Đúng</span>";
        } else if (idx === rec.selected) {
          cls += " is-wrong";
          statusHtml = "<span class=\"opt-status\">" + ICONS.x + " Sai</span>";
        } else {
          cls += " is-dimmed";
        }
      } else if (idx === rec.selected) {
        cls += " is-selected";
      }

      html += "<button type=\"button\" class=\"" + cls + "\" data-p-opt=\"" + idx + "\"" + (showResult ? " disabled" : "") + ">";
      html += "<span class=\"opt-chip\">" + (LETTERS[idx] || (idx + 1)) + "</span>";
      html += "<span class=\"opt-text\">" + optText + "</span>";
      html += statusHtml;
      html += "</button>";
    });
    html += "</div>";

    // 3-Tier Explanation Box (shown once graded or revealed)
    if (showResult) {
      html += buildExplanationHtml(q, null);
    }

    // Footer Buttons
    html += "<div class=\"q-footer\">";
    html += "<div class=\"q-footer-group\">";
    html += "<button type=\"button\" id=\"btn-q-prev\" class=\"btn\"" + (pos <= 0 ? " disabled" : "") + ">&larr; Câu trước</button>";
    html += "<button type=\"button\" id=\"btn-q-next\" class=\"btn btn-primary\"" + (pos >= totalFiltered - 1 ? " disabled" : "") + ">Câu tiếp theo &rarr;</button>";
    html += "</div>";

    html += "<div class=\"q-footer-group\">";
    html += "<button type=\"button\" id=\"btn-q-reveal\" class=\"btn btn-amber\"" + (showResult ? " disabled" : "") + ">" + ICONS.eye + "<span>Xem đáp án đúng</span></button>";
    html += "<button type=\"button\" id=\"btn-q-retry\" class=\"btn\"" + (!hasSelected && !showResult ? " disabled" : "") + ">Làm lại câu này</button>";
    html += "</div>";
    html += "</div>";

    dom.practiceCard.innerHTML = html;
    renderMathIn(dom.practiceCard);

    // Wire Card Interactions
    document.getElementById("btn-q-bookmark").addEventListener("click", function () {
      togglePracticeBookmark(q.id);
    });

    dom.practiceCard.querySelectorAll("[data-p-opt]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectPracticeOption(q, Number(btn.getAttribute("data-p-opt")));
      });
    });

    document.getElementById("btn-q-prev").addEventListener("click", function () {
      stepPracticeQuestion(-1);
    });
    document.getElementById("btn-q-next").addEventListener("click", function () {
      stepPracticeQuestion(1);
    });
    document.getElementById("btn-q-reveal").addEventListener("click", function () {
      revealPracticeQuestion(q);
    });
    document.getElementById("btn-q-retry").addEventListener("click", function () {
      retryPracticeQuestion(q);
    });
  }

  function renderPracticeGrid(filtered, currentId) {
    let html = "";
    filtered.forEach(function (q) {
      const rec = getPracticeAnswer(q.id);
      const isMarked = state.practice.bookmarks.has(q.id);
      let cls = "q-cell";
      if (q.id === currentId) cls += " is-current";
      if (isMarked) cls += " is-marked";
      if (rec.graded && rec.selected !== null) {
        cls += rec.selected === q.answer ? " is-correct" : " is-wrong";
      } else if (rec.selected !== null) {
        cls += " is-selected-ungraded";
      }
      html += "<button type=\"button\" class=\"" + cls + "\" data-grid-qid=\"" + escapeHtml(q.id) + "\" title=\"Câu " + q.num + " — " + escapeHtml(META.chapters[q.chapter].short) + "\">" + q.num + "</button>";
    });

    dom.practiceGrid.innerHTML = html;

    dom.practiceGrid.querySelectorAll("[data-grid-qid]").forEach(function (cell) {
      cell.addEventListener("click", function () {
        const targetId = cell.getAttribute("data-grid-qid");
        state.practice.pinnedQId = null;
        state.practice.currentQId = targetId;
        renderPracticeAll();
      });
    });

    // Gently keep current cell visible inside grid box only
    const activeCell = dom.practiceGrid.querySelector(".q-cell.is-current");
    if (activeCell) {
      const box = dom.practiceGrid;
      const cellTop = activeCell.offsetTop;
      const cellBot = cellTop + activeCell.offsetHeight;
      if (cellTop < box.scrollTop) {
        box.scrollTop = Math.max(0, cellTop - 8);
      } else if (cellBot > box.scrollTop + box.clientHeight) {
        box.scrollTop = cellBot - box.clientHeight + 8;
      }
    }
  }

  function selectPracticeOption(q, optIdx) {
    const rec = getPracticeAnswer(q.id);
    if (rec.graded || rec.revealed) return;

    state.practice.pinnedQId = q.id;
    state.practice.answers[q.id] = {
      selected: optIdx,
      graded: Boolean(state.practice.instantCheck),
      revealed: Boolean(state.practice.instantCheck)
    };
    renderPracticeAll();
  }

  function revealPracticeQuestion(q) {
    const rec = getPracticeAnswer(q.id);
    state.practice.pinnedQId = q.id;
    state.practice.answers[q.id] = {
      selected: rec.selected,
      graded: rec.selected !== null ? true : rec.graded,
      revealed: true
    };
    renderPracticeAll();
  }

  function retryPracticeQuestion(q) {
    delete state.practice.answers[q.id];
    state.practice.pinnedQId = q.id;
    renderPracticeAll();
  }

  function togglePracticeBookmark(qId) {
    if (state.practice.bookmarks.has(qId)) {
      state.practice.bookmarks.delete(qId);
    } else {
      state.practice.bookmarks.add(qId);
    }
    state.practice.pinnedQId = qId;
    renderPracticeAll();
  }

  function stepPracticeQuestion(delta) {
    const filtered = getFilteredPracticeList();
    if (filtered.length === 0) return;

    const curPos = filtered.findIndex(function (q) { return q.id === state.practice.currentQId; });
    const nextPos = curPos + delta;
    if (nextPos < 0 || nextPos >= filtered.length) return;

    const nextQ = filtered[nextPos];
    state.practice.pinnedQId = null;
    state.practice.currentQId = nextQ.id;
    renderPracticeAll();
  }

  function confirmPracticeReset() {
    openModal(
      "Làm lại từ đầu?",
      "<p>Toàn bộ kết quả đã làm (đúng, sai) và danh sách đánh dấu xem lại của <strong>170 câu hỏi</strong> sẽ được đặt lại về 0.</p>",
      [
        { label: "Huỷ bỏ", className: "" },
        {
          label: "Xác nhận làm lại",
          className: "btn-rose",
          onClick: function () {
            state.practice.answers = {};
            state.practice.bookmarks = new Set();
            state.practice.pinnedQId = null;
            state.practice.orderIds = state.bank.map(function (q) { return q.id; });
            state.practice.shuffled = false;
            state.practice.chapter = "all";
            state.practice.status = "all";
            state.practice.currentQId = state.practice.orderIds[0] || null;
            dom.practiceChSelect.value = "all";
            dom.practiceStatusSelect.value = "all";
            savePracticeState();
            renderPracticeAll();
            showToast("Đã đặt lại toàn bộ tiến độ luyện tập!");
          }
        }
      ]
    );
  }

  function shufflePracticeOrder() {
    state.practice.orderIds = shuffleArray(state.bank.map(function (q) { return q.id; }));
    state.practice.shuffled = true;
    state.practice.pinnedQId = null;
    const filtered = getFilteredPracticeList();
    if (filtered.length > 0) {
      state.practice.currentQId = filtered[0].id;
    }
    savePracticeState();
    renderPracticeAll();
    showToast("Đã trộn ngẫu nhiên thứ tự câu hỏi!");
  }

  // ==========================================================================
  // TAB 2: THI THỬ (25 PHÚT / 45 PHÚT / 60 PHÚT)
  // ==========================================================================
  function drawBalancedFromPool(pool, count) {
    if (pool.length <= count) return shuffleArray(pool);

    const buckets = {};
    QTYPES.forEach(function (qt) { buckets[qt] = []; });
    pool.forEach(function (q) {
      const k = buckets[q.qType] ? q.qType : "concept_tf";
      buckets[k].push(q);
    });
    QTYPES.forEach(function (qt) { buckets[qt] = shuffleArray(buckets[qt]); });

    const chosen = [];
    const seen = new Set();
    const qTypeOrder = shuffleArray(QTYPES);

    let progress = true;
    while (chosen.length < count && progress) {
      progress = false;
      for (let i = 0; i < qTypeOrder.length && chosen.length < count; i++) {
        const b = buckets[qTypeOrder[i]];
        if (b.length > 0) {
          const item = b.pop();
          if (!seen.has(item.id)) {
            chosen.push(item);
            seen.add(item.id);
            progress = true;
          }
        }
      }
    }
    return chosen;
  }

  function buildStratifiedQuestions(dist) {
    const chosen = [];
    const seen = new Set();
    let totalTarget = 0;

    CHAPTERS.forEach(function (ch) {
      const need = dist[ch] || 0;
      totalTarget += need;
      const pool = state.bank.filter(function (q) { return q.chapter === ch; });
      const picked = drawBalancedFromPool(pool, need);
      picked.forEach(function (q) {
        chosen.push(q);
        seen.add(q.id);
      });
    });

    if (chosen.length < totalTarget) {
      const rest = state.bank.filter(function (q) { return !seen.has(q.id); });
      drawBalancedFromPool(rest, totalTarget - chosen.length).forEach(function (q) {
        chosen.push(q);
      });
    }

    // Authentic PH1003 exam progression (Ch. 4 -> Ch. 8)
    chosen.sort(function (a, b) { return a.chapter - b.chapter; });
    return chosen;
  }

  function prepareExamItem(q, shuffleOptions) {
    const count = q.options.length;
    let perm = [];
    for (let i = 0; i < count; i++) perm.push(i);

    if (shuffleOptions && count === 4 && !hasPositionalOption(q.options)) {
      perm = shuffleArray(perm);
    }

    return {
      question: q,
      perm: perm,
      displayOptions: perm.map(function (idx) { return q.options[idx]; }),
      correctIndex: perm.indexOf(q.answer),
      selectedIndex: null,
      expOpen: false
    };
  }

  function stopExamTimer() {
    if (state.exam.timerHandle) {
      clearInterval(state.exam.timerHandle);
      state.exam.timerHandle = null;
    }
  }

  function updateExamIntroPresetUi() {
    const preset = EXAM_PRESETS[state.exam.presetKey] || EXAM_PRESETS[20];
    dom.examSummaryCount.textContent = preset.count + " câu phân tầng";
    dom.examSummaryTime.textContent = preset.minutes + " phút";
    dom.examPresetNote.textContent = preset.note;

    document.querySelectorAll(".exam-preset-btn[data-exam-preset]").forEach(function (btn) {
      btn.classList.toggle("is-active", Number(btn.getAttribute("data-exam-preset")) === preset.count);
    });
  }

  function syncExamViews() {
    const isIdle = state.exam.status === "idle";
    dom.examIntro.classList.toggle("hidden", !isIdle);
    dom.examWorkspace.classList.toggle("hidden", isIdle);
    if (isIdle) {
      updateExamIntroPresetUi();
    }
    syncQuickRefLock();
  }

  function startExamSession(customQuestions, customTitle, customMinutes) {
    stopExamTimer();

    const preset = EXAM_PRESETS[state.exam.presetKey] || EXAM_PRESETS[20];
    const questions = Array.isArray(customQuestions) && customQuestions.length > 0
      ? customQuestions
      : buildStratifiedQuestions(preset.dist);

    if (questions.length === 0) {
      showToast("Không có câu hỏi để tạo đề thi!", true);
      return;
    }

    const minutes = customMinutes || preset.minutes;
    const shuffleOpts = Boolean(dom.examShuffleCheckbox ? dom.examShuffleCheckbox.checked : state.exam.shuffleOptions);
    state.exam.shuffleOptions = shuffleOpts;

    state.exam.status = "running";
    state.exam.modeTitle = customTitle || preset.label;
    state.exam.items = questions.map(function (q) { return prepareExamItem(q, shuffleOpts); });
    state.exam.timeLimitSec = minutes * 60;
    state.exam.remainingSec = minutes * 60;
    state.exam.elapsedSec = 0;
    state.exam.allExpOpen = false;

    dom.examResultBox.classList.add("hidden");
    dom.examResultBox.innerHTML = "";
    dom.btnExamSubmit.classList.remove("hidden");
    dom.btnExamCancel.textContent = "Huỷ đề";
    dom.examTotalNum.textContent = String(state.exam.items.length);
    dom.examPickedNum.textContent = "0";
    dom.examModeTag.textContent = "• " + state.exam.modeTitle;

    syncExamViews();
    updateExamTimerUi();
    renderExamQuestionsList();

    state.exam.timerHandle = setInterval(function () {
      if (state.exam.status !== "running") {
        stopExamTimer();
        return;
      }
      state.exam.elapsedSec += 1;
      state.exam.remainingSec = Math.max(0, state.exam.timeLimitSec - state.exam.elapsedSec);
      updateExamTimerUi();

      if (state.exam.remainingSec <= 0) {
        stopExamTimer();
        showToast("Đã hết thời gian! Hệ thống tự động nộp và chấm bài.", true);
        gradeExam();
      }
    }, 1000);

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updateExamTimerUi() {
    dom.examTimerText.textContent = formatMMSS(state.exam.remainingSec);
    const isDanger = state.exam.status === "running" && state.exam.remainingSec < 180;
    dom.examTimerPill.classList.toggle("is-danger", isDanger);
  }

  function updateExamPickedCounter() {
    const picked = state.exam.items.filter(function (it) { return it.selectedIndex !== null; }).length;
    dom.examPickedNum.textContent = String(picked);
  }

  function renderExamQuestionsList() {
    const isGraded = state.exam.status === "graded";
    let html = "";

    state.exam.items.forEach(function (it, idx) {
      const q = it.question;
      let verdictPill = "";
      if (isGraded) {
        if (it.selectedIndex === null) {
          verdictPill = "<span class=\"pill pill-amber\">Bỏ trống</span>";
        } else if (it.selectedIndex === it.correctIndex) {
          verdictPill = "<span class=\"pill pill-ok\">" + ICONS.check + " Đúng</span>";
        } else {
          verdictPill = "<span class=\"pill pill-bad\">" + ICONS.x + " Sai</span>";
        }
      }

      html += "<article class=\"card exam-q-card\" data-exam-card=\"" + idx + "\">";
      html += "<div class=\"card-meta-row\">";
      html += "<div class=\"card-meta-left\">";
      html += "<span class=\"pill pill-dark\">Câu " + (idx + 1) + "</span>";
      html += "<span class=\"card-meta-muted\">(Câu gốc #" + q.num + " &bull; " + escapeHtml(META.chapters[q.chapter].short) + " &bull; " + escapeHtml(q.sourceLabel) + ")</span>";
      html += "</div>";
      html += verdictPill;
      html += "</div>";

      html += "<div class=\"exam-q-stem\">" + q.stem + "</div>";
      if (q.svg) {
        html += "<div class=\"svg-diagram-box\">" + q.svg + "</div>";
      }

      html += "<div class=\"options-grid-2x2\">";
      it.displayOptions.forEach(function (optText, oi) {
        let cls = "option-btn";
        let statusTag = "";
        if (isGraded) {
          if (oi === it.correctIndex) {
            cls += " is-correct";
            statusTag = "<span class=\"opt-status\">" + ICONS.check + " Đúng</span>";
          } else if (oi === it.selectedIndex) {
            cls += " is-wrong";
            statusTag = "<span class=\"opt-status\">" + ICONS.x + " Sai</span>";
          } else {
            cls += " is-dimmed";
          }
        } else if (oi === it.selectedIndex) {
          cls += " is-selected";
        }

        html += "<button type=\"button\" class=\"" + cls + "\" data-exam-q=\"" + idx + "\" data-exam-opt=\"" + oi + "\"" + (isGraded ? " disabled" : "") + ">";
        html += "<span class=\"opt-chip\">" + (LETTERS[oi] || (oi + 1)) + "</span>";
        html += "<span class=\"opt-text\">" + optText + "</span>";
        html += statusTag;
        html += "</button>";
      });
      html += "</div>";

      if (isGraded) {
        html += "<div class=\"card-exp-toggle-row\">";
        html += "<button type=\"button\" class=\"btn btn-sm btn-amber\" data-exam-exp-toggle=\"" + idx + "\">" + (it.expOpen ? (ICONS.chevUp + " Ẩn giải thích") : (ICONS.chevDown + " Xem giải thích")) + "</button>";
        html += "</div>";
        html += "<div id=\"exam-exp-" + idx + "\"" + (it.expOpen ? "" : " class=\"hidden\"") + ">";
        if (it.expOpen) {
          html += buildExplanationHtml(q, it.perm);
        }
        html += "</div>";
      }

      html += "</article>";
    });

    dom.examList.innerHTML = html;
    renderMathIn(dom.examList);

    // Wire option buttons (fast surgical DOM update while running, no re-render flicker!)
    if (!isGraded) {
      dom.examList.querySelectorAll("[data-exam-q]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const qIdx = Number(btn.getAttribute("data-exam-q"));
          const optIdx = Number(btn.getAttribute("data-exam-opt"));
          const item = state.exam.items[qIdx];
          if (!item || state.exam.status !== "running") return;

          item.selectedIndex = optIdx;
          const card = dom.examList.querySelector("[data-exam-card=\"" + qIdx + "\"]");
          if (card) {
            card.querySelectorAll("[data-exam-opt]").forEach(function (ob) {
              ob.classList.toggle("is-selected", Number(ob.getAttribute("data-exam-opt")) === optIdx);
            });
          }
          updateExamPickedCounter();
        });
      });
    } else {
      dom.examList.querySelectorAll("[data-exam-exp-toggle]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const idx = Number(btn.getAttribute("data-exam-exp-toggle"));
          const item = state.exam.items[idx];
          const box = document.getElementById("exam-exp-" + idx);
          if (!item || !box) return;

          item.expOpen = !item.expOpen;
          if (item.expOpen) {
            if (!box.innerHTML.trim()) {
              box.innerHTML = buildExplanationHtml(item.question, item.perm);
              renderMathIn(box);
            }
            box.classList.remove("hidden");
            btn.innerHTML = ICONS.chevUp + " Ẩn giải thích";
          } else {
            box.classList.add("hidden");
            btn.innerHTML = ICONS.chevDown + " Xem giải thích";
          }
        });
      });
    }
  }

  function confirmExamSubmit() {
    if (state.exam.status !== "running") return;
    const total = state.exam.items.length;
    const picked = state.exam.items.filter(function (it) { return it.selectedIndex !== null; }).length;
    const blank = total - picked;

    const title = blank > 0 ? "Nộp bài sớm?" : "Xác nhận nộp bài?";
    const body = blank > 0
      ? "<p>Bạn mới chọn <strong>" + picked + " / " + total + " câu</strong> (còn <strong>" + blank + " câu bỏ trống</strong>).</p><p>Bạn có chắc chắn muốn nộp bài và chấm điểm ngay bây giờ không?</p>"
      : "<p>Bạn đã hoàn thành đủ <strong>" + total + " / " + total + " câu</strong>. Nộp bài để xem điểm số và lời giải chi tiết 3 tầng?</p>";

    openModal(title, body, [
      { label: "Huỷ bỏ", className: "" },
      { label: "Đồng ý", className: "btn-emerald", onClick: gradeExam }
    ]);
  }

  function gradeExam() {
    stopExamTimer();
    state.exam.status = "graded";
    syncQuickRefLock();
    updateExamTimerUi();

    dom.btnExamSubmit.classList.add("hidden");
    dom.btnExamCancel.textContent = "← Về chọn đề";

    const items = state.exam.items;
    const total = items.length;
    let correct = 0;
    const byChapter = {};
    CHAPTERS.forEach(function (ch) { byChapter[ch] = { c: 0, t: 0 }; });

    const wrongQuestions = [];
    items.forEach(function (it) {
      const ch = it.question.chapter;
      if (byChapter[ch]) byChapter[ch].t += 1;
      if (it.selectedIndex === it.correctIndex) {
        correct += 1;
        if (byChapter[ch]) byChapter[ch].c += 1;
      } else {
        wrongQuestions.push(it.question);
      }
    });

    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    const score10 = total > 0 ? (correct / total) * 10 : 0;
    const scoreHcmut = Math.round(score10 * 4) / 4;
    const passed = score10 >= 5.0;

    let chChipsHtml = "";
    CHAPTERS.forEach(function (ch) {
      const d = byChapter[ch];
      if (!d || d.t === 0) return;
      const chPct = Math.round((d.c / d.t) * 100);
      const cls = chPct >= 75 ? "is-good" : (chPct >= 50 ? "is-mid" : "is-weak");
      chChipsHtml += "<span class=\"ch-score-chip " + cls + "\">Ch. " + ch + ": " + d.c + "/" + d.t + "</span>";
    });

    let resHtml = "<div class=\"exam-result-grid\">";
    resHtml += "<div class=\"exam-result-left\">";
    resHtml += passed
      ? "<span class=\"pill pill-ok\">" + ICONS.check + " Đạt yêu cầu (&ge; 5.0)</span>"
      : "<span class=\"pill pill-bad\">" + ICONS.x + " Chưa đạt (&lt; 5.0)</span>";
    resHtml += "<h2 class=\"exam-result-title\">Kết quả bài thi thử của bạn</h2>";
    resHtml += "<p class=\"exam-result-sub\">Bạn trả lời đúng <strong>" + correct + " / " + total + " câu hỏi (" + pct + "%)</strong> trong thời gian " + formatMMSS(state.exam.elapsedSec) + ". Xem chi tiết đáp án đúng/sai bên dưới.</p>";
    resHtml += "<div class=\"chapter-chips-row\">" + chChipsHtml + "</div>";
    resHtml += "</div>";

    resHtml += "<div class=\"exam-result-right\">";
    resHtml += "<div class=\"score-card\">";
    resHtml += "<div class=\"score-card-label\">Điểm số (Thang 10)</div>";
    resHtml += "<div class=\"score-card-num\">" + score10.toFixed(1) + "</div>";
    resHtml += "<div class=\"score-card-hcmut\">Làm tròn 0,25: <strong>" + scoreHcmut.toFixed(2) + "</strong></div>";
    resHtml += "</div>";

    resHtml += "<div class=\"exam-result-actions\">";
    resHtml += "<button type=\"button\" id=\"btn-exam-new\" class=\"btn btn-primary\">Tạo đề thi mới</button>";
    if (wrongQuestions.length > 0) {
      resHtml += "<button type=\"button\" id=\"btn-exam-retry-wrong\" class=\"btn btn-rose\">Làm lại " + wrongQuestions.length + " câu sai</button>";
    }
    resHtml += "<button type=\"button\" id=\"btn-exam-toggle-all-exp\" class=\"btn btn-amber\">" + ICONS.book + "<span>Mở tất cả giải thích</span></button>";
    resHtml += "</div></div></div>";

    dom.examResultBox.innerHTML = resHtml;
    dom.examResultBox.classList.remove("hidden");

    renderExamQuestionsList();

    // Wire Result Box Buttons
    document.getElementById("btn-exam-new").addEventListener("click", function () {
      startExamSession(null, null, null);
    });

    const retryWrongBtn = document.getElementById("btn-exam-retry-wrong");
    if (retryWrongBtn) {
      retryWrongBtn.addEventListener("click", function () {
        const mins = Math.max(5, Math.ceil(wrongQuestions.length * 1.25));
        startExamSession(wrongQuestions, "Làm lại " + wrongQuestions.length + " câu sai/trống", mins);
      });
    }

    const toggleAllBtn = document.getElementById("btn-exam-toggle-all-exp");
    if (toggleAllBtn) {
      toggleAllBtn.addEventListener("click", function () {
        state.exam.allExpOpen = !state.exam.allExpOpen;
        state.exam.items.forEach(function (it) { it.expOpen = state.exam.allExpOpen; });
        toggleAllBtn.innerHTML = state.exam.allExpOpen
          ? (ICONS.chevUp + "<span>Thu gọn tất cả giải thích</span>")
          : (ICONS.book + "<span>Mở tất cả giải thích</span>");
        renderExamQuestionsList();
      });
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetExamToIdle() {
    stopExamTimer();
    state.exam.status = "idle";
    state.exam.items = [];
    dom.examResultBox.classList.add("hidden");
    dom.examList.innerHTML = "";
    syncExamViews();
  }

  function handleExamCancelClick() {
    if (state.exam.status === "running") {
      openModal(
        "Huỷ bài thi hiện tại?",
        "<p>Bài thi thử đang chạy đồng hồ. Nếu huỷ đề ngay bây giờ, các câu bạn đã chọn sẽ không được lưu.</p>",
        [
          { label: "Làm tiếp", className: "btn-primary" },
          { label: "Huỷ đề", className: "btn-rose", onClick: resetExamToIdle }
        ]
      );
    } else {
      resetExamToIdle();
    }
  }

  // ==========================================================================
  // TAB 3: TRA CỨU & ÔN NHANH
  // ==========================================================================
  function getFilteredBrowseList() {
    const b = state.browse;
    const rawQ = b.query.trim().toLowerCase();
    const foldedQ = foldQuery(b.query);

    return state.bank.filter(function (q) {
      if (b.chapter !== "all" && String(q.chapter) !== String(b.chapter)) return false;

      const tf = b.typeFilter;
      if (tf === "trap" && !(q.isTrap || q.difficulty === "boss")) return false;
      if (tf === "svg" && !q.svg) return false;
      if (tf.indexOf("qtype:") === 0 && q.qType !== tf.slice(6)) return false;

      if (rawQ) {
        if (q.searchBlob.indexOf(rawQ) === -1 && q.searchBlob.indexOf(foldedQ) === -1) {
          return false;
        }
      }
      return true;
    });
  }

  function buildBrowseCardInnerHtml(q) {
    const showAns = state.browse.showAnswers;
    const picked = typeof state.browse.picked[q.id] === "number" ? state.browse.picked[q.id] : null;
    const expOpen = Boolean(state.browse.expOpen[q.id]);

    let html = "<div class=\"card-meta-row\">";
    html += "<div class=\"card-meta-left\">";
    html += "<span class=\"pill pill-blue\">Câu " + q.num + "</span>";
    html += "<span class=\"pill pill-slate\">" + escapeHtml(META.chapters[q.chapter].short) + " &bull; " + escapeHtml(META.qTypeLabels[q.qType]) + "</span>";
    html += "<span class=\"card-meta-muted\">" + escapeHtml(q.sourceLabel) + "</span>";
    if (q.isTrap || q.difficulty === "boss") {
      html += "<span class=\"pill pill-amber pill-compact\">Bẫy L.O.1</span>";
    }
    html += "</div>";
    html += "<button type=\"button\" class=\"btn btn-sm btn-amber\" data-browse-exp=\"" + escapeHtml(q.id) + "\">" + (expOpen ? (ICONS.chevUp + " Ẩn giải thích") : (ICONS.chevDown + " Giải thích")) + "</button>";
    html += "</div>";

    html += "<div class=\"browse-q-stem\">" + q.stem + "</div>";
    if (q.svg) {
      html += "<div class=\"svg-diagram-box\">" + q.svg + "</div>";
    }

    html += "<div class=\"options-grid-2x2\">";
    q.options.forEach(function (optText, oi) {
      let cls = "option-btn";
      let statusHtml = "";

      if (picked !== null) {
        if (oi === q.answer) {
          cls += " is-correct";
          statusHtml = "<span class=\"opt-status\">" + ICONS.check + " Đúng</span>";
        } else if (oi === picked) {
          cls += " is-wrong";
          statusHtml = "<span class=\"opt-status\">" + ICONS.x + " Sai</span>";
        } else {
          cls += " is-dimmed";
        }
      } else if (showAns && oi === q.answer) {
        cls += " is-correct";
        statusHtml = "<span class=\"opt-status\">" + ICONS.check + " Đúng</span>";
      }

      html += "<button type=\"button\" class=\"" + cls + "\" data-browse-q=\"" + escapeHtml(q.id) + "\" data-browse-opt=\"" + oi + "\">";
      html += "<span class=\"opt-chip\">" + (LETTERS[oi] || (oi + 1)) + "</span>";
      html += "<span class=\"opt-text\">" + optText + "</span>";
      html += statusHtml;
      html += "</button>";
    });
    html += "</div>";

    if (expOpen) {
      html += buildExplanationHtml(q, null);
    }
    return html;
  }

  function renderBrowseList() {
    if (state.browse.observer) {
      state.browse.observer.disconnect();
      state.browse.observer = null;
    }

    const list = getFilteredBrowseList();
    dom.browseCountText.textContent = "Đang hiển thị " + list.length + " / " + state.bank.length + " câu hỏi";

    if (list.length === 0) {
      dom.browseList.innerHTML =
        "<div class=\"card empty-box\">" +
        "<h3>Không tìm thấy câu hỏi phù hợp</h3>" +
        "<p>Hãy thử rút gọn từ khóa tìm kiếm hoặc đặt lại bộ lọc chương / dạng câu hỏi.</p>" +
        "<button type=\"button\" id=\"btn-browse-reset-filter\" class=\"btn btn-primary\">Hiển thị tất cả 170 câu</button>" +
        "</div>";
      const resetBtn = document.getElementById("btn-browse-reset-filter");
      if (resetBtn) {
        resetBtn.addEventListener("click", function () {
          state.browse.query = "";
          state.browse.chapter = "all";
          state.browse.typeFilter = "all";
          dom.browseSearchInput.value = "";
          dom.browseSearchClear.classList.add("hidden");
          dom.browseChSelect.value = "all";
          dom.browseTypeSelect.value = "all";
          renderBrowseList();
        });
      }
      return;
    }

    let html = "";
    list.forEach(function (q) {
      html += "<article class=\"card browse-q-card\" data-browse-card=\"" + escapeHtml(q.id) + "\">";
      html += buildBrowseCardInnerHtml(q);
      html += "</article>";
    });
    dom.browseList.innerHTML = html;

    // Render KaTeX immediately on top cards, lazy-render remaining cards smoothly on scroll
    const cards = Array.from(dom.browseList.querySelectorAll(".browse-q-card"));
    const eagerCount = Math.min(18, cards.length);
    for (let i = 0; i < eagerCount; i++) {
      renderMathIn(cards[i]);
      cards[i].dataset.mathDone = "1";
    }

    if (cards.length > eagerCount) {
      if (typeof window.IntersectionObserver === "function") {
        const obs = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              const cardEl = entry.target;
              if (cardEl.dataset.mathDone !== "1") {
                renderMathIn(cardEl);
                cardEl.dataset.mathDone = "1";
              }
              obs.unobserve(cardEl);
            }
          });
        }, { rootMargin: "450px 0px" });

        for (let j = eagerCount; j < cards.length; j++) {
          obs.observe(cards[j]);
        }
        state.browse.observer = obs;
      } else {
        for (let k = eagerCount; k < cards.length; k++) {
          renderMathIn(cards[k]);
          cards[k].dataset.mathDone = "1";
        }
      }
    }
  }

  function refreshSingleBrowseCard(qId) {
    const q = state.bankById.get(qId);
    if (!q) return;
    const escId = (window.CSS && typeof window.CSS.escape === "function")
      ? window.CSS.escape(qId)
      : String(qId).replace(/"/g, '\\"');
    const card = dom.browseList.querySelector("[data-browse-card=\"" + escId + "\"]");
    if (!card) return;
    card.innerHTML = buildBrowseCardInnerHtml(q);
    renderMathIn(card);
    card.dataset.mathDone = "1";
  }

  // Event delegation for Browse list (instant self-check + explanation toggle)
  function handleBrowseListClick(ev) {
    const expBtn = ev.target.closest("[data-browse-exp]");
    if (expBtn) {
      const qId = expBtn.getAttribute("data-browse-exp");
      state.browse.expOpen[qId] = !state.browse.expOpen[qId];
      refreshSingleBrowseCard(qId);
      return;
    }

    const optBtn = ev.target.closest("[data-browse-q]");
    if (optBtn) {
      const qId = optBtn.getAttribute("data-browse-q");
      const optIdx = Number(optBtn.getAttribute("data-browse-opt"));
      if (state.browse.picked[qId] === optIdx) {
        delete state.browse.picked[qId];
      } else {
        state.browse.picked[qId] = optIdx;
      }
      refreshSingleBrowseCard(qId);
    }
  }

  // ==========================================================================
  // Keyboard Shortcuts
  // ==========================================================================
  function handleKeydown(ev) {
    if (ev.key === "Escape") {
      if (state.modalOpen) { closeModal(); return; }
      if (state.drawerOpen) { closeDrawer(); return; }
    }

    if (state.modalOpen || state.drawerOpen) return;
    if (state.activeTab !== "practice") return;

    const tag = ev.target && ev.target.tagName ? ev.target.tagName.toLowerCase() : "";
    if (tag === "input" || tag === "textarea" || tag === "select") return;
    if (ev.ctrlKey || ev.metaKey || ev.altKey) return;

    const q = state.practice.currentQId ? state.bankById.get(state.practice.currentQId) : null;
    if (!q) return;

    const k = ev.key.toLowerCase();
    if (k === "1" || k === "a") { ev.preventDefault(); selectPracticeOption(q, 0); }
    else if (k === "2" || k === "b") { ev.preventDefault(); selectPracticeOption(q, 1); }
    else if (k === "3" || k === "c") { ev.preventDefault(); selectPracticeOption(q, 2); }
    else if (k === "4" || k === "d") { ev.preventDefault(); selectPracticeOption(q, 3); }
    else if (ev.key === "ArrowLeft") { ev.preventDefault(); stepPracticeQuestion(-1); }
    else if (ev.key === "ArrowRight") { ev.preventDefault(); stepPracticeQuestion(1); }
    else if (k === "f") { ev.preventDefault(); togglePracticeBookmark(q.id); }
  }

  // ==========================================================================
  // Bootstrap
  // ==========================================================================
  function cacheDom() {
    dom.brandHomeBtn = document.getElementById("brand-home-btn");
    dom.quickrefBtn = document.getElementById("quickref-toggle-btn");
    dom.themeBtn = document.getElementById("theme-toggle-btn");
    dom.themeIcon = document.getElementById("theme-toggle-icon");
    dom.themeLabel = document.getElementById("theme-toggle-label");

    dom.panelPractice = document.getElementById("panel-practice");
    dom.panelExam = document.getElementById("panel-exam");
    dom.panelBrowse = document.getElementById("panel-browse");

    // Practice DOM
    dom.statDone = document.getElementById("stat-done-count");
    dom.statTotal = document.getElementById("stat-total-count");
    dom.statCorrect = document.getElementById("stat-correct-count");
    dom.statWrong = document.getElementById("stat-wrong-count");
    dom.statMarked = document.getElementById("stat-marked-count");
    dom.progressPct = document.getElementById("progress-percent");
    dom.progressFill = document.getElementById("progress-fill");
    dom.progressAria = document.getElementById("progress-bar-aria");
    dom.btnReset = document.getElementById("btn-practice-reset");
    dom.btnShuffle = document.getElementById("btn-practice-shuffle");
    dom.practiceChSelect = document.getElementById("practice-chapter-select");
    dom.practiceStatusSelect = document.getElementById("practice-status-select");
    dom.practiceInstantCheck = document.getElementById("practice-instant-check");
    dom.practiceCard = document.getElementById("practice-card");
    dom.practiceGrid = document.getElementById("practice-grid");
    dom.navFilteredCount = document.getElementById("nav-filtered-count");

    // Exam DOM
    dom.examIntro = document.getElementById("exam-intro");
    dom.examSummaryCount = document.getElementById("exam-summary-count");
    dom.examSummaryTime = document.getElementById("exam-summary-time");
    dom.examPresetNote = document.getElementById("exam-preset-note");
    dom.examShuffleCheckbox = document.getElementById("exam-shuffle-options");
    dom.btnStartExam = document.getElementById("btn-start-exam");
    dom.examWorkspace = document.getElementById("exam-workspace");
    dom.examTimerPill = document.getElementById("exam-timer-pill");
    dom.examTimerText = document.getElementById("exam-timer-text");
    dom.examPickedNum = document.getElementById("exam-picked-num");
    dom.examTotalNum = document.getElementById("exam-total-num");
    dom.examModeTag = document.getElementById("exam-mode-tag");
    dom.btnExamSubmit = document.getElementById("btn-exam-submit");
    dom.btnExamCancel = document.getElementById("btn-exam-cancel");
    dom.examResultBox = document.getElementById("exam-result-box");
    dom.examList = document.getElementById("exam-questions-list");

    // Browse DOM
    dom.browseSearchInput = document.getElementById("browse-search-input");
    dom.browseSearchClear = document.getElementById("browse-search-clear");
    dom.browseChSelect = document.getElementById("browse-chapter-select");
    dom.browseTypeSelect = document.getElementById("browse-type-select");
    dom.browseShowAnswers = document.getElementById("browse-show-answers");
    dom.browseCountText = document.getElementById("browse-count-text");
    dom.browseList = document.getElementById("browse-list");

    // Drawer, Modal & Toast
    dom.drawerBackdrop = document.getElementById("drawer-backdrop");
    dom.quickrefDrawer = document.getElementById("quickref-drawer");
    dom.drawerCloseBtn = document.getElementById("drawer-close-btn");
    dom.drawerBody = document.getElementById("drawer-body");

    dom.modalBackdrop = document.getElementById("modal-backdrop");
    dom.modalTitle = document.getElementById("modal-title");
    dom.modalBody = document.getElementById("modal-body");
    dom.modalActions = document.getElementById("modal-actions");
    dom.modalCloseBtn = document.getElementById("modal-close-btn");
    dom.toastContainer = document.getElementById("toast-container");
  }

  function bindEvents() {
    // Header & Tabs
    dom.brandHomeBtn.addEventListener("click", function () { switchTab("practice"); });
    dom.themeBtn.addEventListener("click", toggleTheme);
    dom.quickrefBtn.addEventListener("click", function () {
      if (state.drawerOpen) closeDrawer();
      else openDrawer();
    });

    document.querySelectorAll(".tab-pill[data-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        switchTab(btn.getAttribute("data-tab"));
      });
    });

    // Tab 1: Practice
    dom.btnReset.addEventListener("click", confirmPracticeReset);
    dom.btnShuffle.addEventListener("click", shufflePracticeOrder);

    dom.practiceChSelect.addEventListener("change", function () {
      state.practice.chapter = dom.practiceChSelect.value;
      state.practice.pinnedQId = null;
      renderPracticeAll();
    });

    dom.practiceStatusSelect.addEventListener("change", function () {
      state.practice.status = dom.practiceStatusSelect.value;
      state.practice.pinnedQId = null;
      renderPracticeAll();
    });

    dom.practiceInstantCheck.addEventListener("change", function () {
      state.practice.instantCheck = dom.practiceInstantCheck.checked;
      if (state.practice.instantCheck) {
        // Grade any selected-but-ungraded practice answers cleanly
        Object.keys(state.practice.answers).forEach(function (id) {
          const rec = state.practice.answers[id];
          if (rec && rec.selected !== null && !rec.graded) {
            rec.graded = true;
            rec.revealed = true;
          }
        });
      }
      savePracticeState();
      renderPracticeAll();
    });

    // Tab 2: Exam
    document.querySelectorAll(".exam-preset-btn[data-exam-preset]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.exam.presetKey = Number(btn.getAttribute("data-exam-preset"));
        updateExamIntroPresetUi();
      });
    });

    dom.btnStartExam.addEventListener("click", function () {
      startExamSession(null, null, null);
    });
    dom.btnExamSubmit.addEventListener("click", confirmExamSubmit);
    dom.btnExamCancel.addEventListener("click", handleExamCancelClick);

    // Tab 3: Browse
    dom.browseSearchInput.addEventListener("input", function () {
      const val = dom.browseSearchInput.value;
      dom.browseSearchClear.classList.toggle("hidden", val.length === 0);
      clearTimeout(state.browse.searchTimer);
      state.browse.searchTimer = setTimeout(function () {
        state.browse.query = val;
        renderBrowseList();
      }, 140);
    });

    dom.browseSearchClear.addEventListener("click", function () {
      dom.browseSearchInput.value = "";
      dom.browseSearchClear.classList.add("hidden");
      state.browse.query = "";
      renderBrowseList();
      dom.browseSearchInput.focus();
    });

    dom.browseChSelect.addEventListener("change", function () {
      state.browse.chapter = dom.browseChSelect.value;
      renderBrowseList();
    });

    dom.browseTypeSelect.addEventListener("change", function () {
      state.browse.typeFilter = dom.browseTypeSelect.value;
      renderBrowseList();
    });

    dom.browseShowAnswers.addEventListener("change", function () {
      state.browse.showAnswers = dom.browseShowAnswers.checked;
      state.browse.picked = {};
      renderBrowseList();
    });

    dom.browseList.addEventListener("click", handleBrowseListClick);

    // Drawer & Modal
    dom.drawerCloseBtn.addEventListener("click", closeDrawer);
    dom.drawerBackdrop.addEventListener("click", closeDrawer);
    document.querySelectorAll(".drawer-tab[data-drawer-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.drawerTab = btn.getAttribute("data-drawer-tab");
        renderDrawerContent();
      });
    });

    dom.modalCloseBtn.addEventListener("click", closeModal);
    dom.modalBackdrop.addEventListener("click", function (ev) {
      if (ev.target === dom.modalBackdrop) closeModal();
    });

    document.addEventListener("keydown", handleKeydown);
    window.addEventListener("hashchange", function () {
      const h = window.location.hash.replace("#", "");
      if (["practice", "exam", "browse"].includes(h) && h !== state.activeTab) {
        switchTab(h);
      }
    });
  }

  function init() {
    cacheDom();
    syncThemeUi();

    state.bank = normalizeBank(window.VL1_BANK);
    state.bankById = new Map();
    state.bank.forEach(function (q) { state.bankById.set(q.id, q); });

    loadPracticeState();
    dom.practiceInstantCheck.checked = state.practice.instantCheck;

    bindEvents();
    updateExamIntroPresetUi();
    syncQuickRefLock();
    renderPracticeAll();

    const initHash = window.location.hash.replace("#", "");
    if (["exam", "browse"].includes(initHash)) {
      switchTab(initHash);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
