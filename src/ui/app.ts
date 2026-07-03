import {
  REGIONS,
  GROUPS,
  PARTS,
  partsForRegion,
  partMatchesGender,
  type ViewName,
} from "../data/model";
import {
  getLocale,
  detectLocale,
  persistLocale,
  LOCALE_ORDER,
  LOCALES,
  type LocaleCode,
} from "../i18n";
import { renderFigure, type Gender } from "./figure";

type Mode = "prompt" | "region" | "search";

interface State {
  lang: LocaleCode;
  view: ViewName;
  gender: Gender;
  mode: Mode;
  region: string | null;
  query: string;
  highlightPart: string | null;
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function createApp(root: HTMLElement): void {
  const state: State = {
    lang: detectLocale(),
    view: "front",
    gender: "male",
    mode: "prompt",
    region: null,
    query: "",
    highlightPart: null,
  };

  root.innerHTML = shell();

  const $ = <T extends HTMLElement>(sel: string) => root.querySelector(sel) as T;
  const figureWrap = $(".figure-wrap");
  const figureStage = $(".figure-stage");
  const panel = $(".panel");
  const search = $<HTMLInputElement>(".search");

  function t() {
    return getLocale(state.lang);
  }

  function shell(): string {
    return `
      <header class="header">
        <div class="titles">
          <h1 class="title"></h1>
          <p class="subtitle"></p>
        </div>
        <nav class="langs" aria-label="language"></nav>
      </header>
      <div class="toolbar">
        <div class="view-toggle" role="tablist">
          <button class="view-btn" data-view="front" role="tab"></button>
          <button class="view-btn" data-view="side" role="tab"></button>
          <button class="view-btn" data-view="back" role="tab"></button>
          <button class="view-btn" data-view="face" role="tab"></button>
          <button class="view-btn" data-view="faceProfile" role="tab"></button>
        </div>
        <div class="gender-toggle" role="group" aria-label="figure">
          <button class="gender-btn" type="button" data-gender="female" aria-label="Female figure">♀</button>
          <button class="gender-btn" type="button" data-gender="male" aria-label="Male figure">♂</button>
        </div>
        <input class="search" type="search" />
        <button class="skin-btn" data-action="skin"></button>
      </div>
      <main class="stage">
        <div class="figure-wrap">
          <div class="figure-stage"></div>
          <div class="zoom-controls">
            <button class="zoom-btn" type="button" data-zoom="out" aria-label="Zoom out">&minus;</button>
            <button class="zoom-btn" type="button" data-zoom="reset" aria-label="Reset zoom">⟲</button>
            <button class="zoom-btn" type="button" data-zoom="in" aria-label="Zoom in">+</button>
          </div>
        </div>
        <aside class="panel" aria-live="polite"></aside>
      </main>
      <footer class="footer">
        <span class="disclaimer"></span>
        <a class="support-link" href="https://ko-fi.com/ivanbbaev" target="_blank" rel="noopener noreferrer">&#9749; Support</a>
      </footer>`;
  }

  function renderLangs() {
    const nav = $(".langs");
    nav.innerHTML = LOCALE_ORDER.map(
      (code) =>
        `<button class="lang-btn${code === state.lang ? " active" : ""}" data-lang="${code}">${esc(
          LOCALES[code].ui.langName,
        )}</button>`,
    ).join("");
  }

  function updateTexts() {
    const ui = t().ui;
    $(".title").textContent = ui.title;
    $(".subtitle").textContent = ui.subtitle;
    $(".disclaimer").textContent = ui.disclaimer;
    search.placeholder = ui.searchPlaceholder;
    $(".skin-btn").textContent = ui.skinButton;
    $<HTMLElement>('[data-view="front"]').textContent = ui.viewFront;
    $<HTMLElement>('[data-view="side"]').textContent = ui.viewSide;
    $<HTMLElement>('[data-view="back"]').textContent = ui.viewBack;
    $<HTMLElement>('[data-view="face"]').textContent = ui.viewFace;
    $<HTMLElement>('[data-view="faceProfile"]').textContent = ui.viewProfile;
    document.documentElement.lang = state.lang;
    document.title = ui.title;
  }

  /** Short tooltip text for a marker: a specific part's name+meaning, or a region
   *  name + parts preview. */
  function markerInfo(
    regionId: string,
    partId?: string | null,
  ): { title: string; sub: string } {
    const loc = t();
    if (partId) {
      const c = loc.parts[partId];
      return { title: c?.name ?? partId, sub: c?.meaning ?? "" };
    }
    const title = loc.regions[regionId] ?? regionId;
    const parts = partsForRegion(regionId, state.gender);
    const names = parts
      .map((p) => loc.parts[p.id]?.name)
      .filter((n): n is string => !!n);
    const preview = names.slice(0, 3).join(", ");
    const more = names.length > 3 ? "…" : "";
    const sub = `${parts.length} ${loc.ui.partsInRegion}${
      preview ? ` · ${preview}${more}` : ""
    }`;
    return { title, sub };
  }

  // ── zoom / pan ────────────────────────────────────────────────────────────
  // The figure is scaled via a CSS transform; markers counter-scale (see CSS) so
  // they keep a constant pixel size — zooming genuinely spreads dense regions out.
  let zoom = 1;
  let panX = 0;
  let panY = 0;
  let suppressClick = false;

  function applyZoom() {
    const fig = figureStage.querySelector<HTMLElement>(".figure");
    if (!fig) return;
    fig.style.setProperty("--z", String(zoom));
    fig.style.transform = `translate(${panX}px, ${panY}px) scale(${zoom})`;
    figureStage.classList.toggle("zoomed", zoom > 1);
  }

  function clampPan() {
    const w = figureStage.clientWidth;
    const h = figureStage.clientHeight;
    panX = Math.min(0, Math.max(w * (1 - zoom), panX));
    panY = Math.min(0, Math.max(h * (1 - zoom), panY));
  }

  /** Zoom toward a point (cx,cy) in stage coordinates, keeping it under the cursor. */
  function zoomTo(next: number, cx: number, cy: number) {
    next = Math.min(6, Math.max(1, next));
    const r = next / zoom;
    panX = cx - (cx - panX) * r;
    panY = cy - (cy - panY) * r;
    zoom = next;
    if (zoom === 1) {
      panX = 0;
      panY = 0;
    }
    clampPan();
    applyZoom();
  }

  function resetZoom() {
    zoom = 1;
    panX = 0;
    panY = 0;
    applyZoom();
  }

  figureStage.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      const rect = figureStage.getBoundingClientRect();
      const factor = e.deltaY < 0 ? 1.18 : 1 / 1.18;
      zoomTo(zoom * factor, e.clientX - rect.left, e.clientY - rect.top);
    },
    { passive: false },
  );

  figureStage.addEventListener("dblclick", (e) => {
    e.preventDefault();
    const rect = figureStage.getBoundingClientRect();
    const cx = e.clientX - rect.left;
    const cy = e.clientY - rect.top;
    if (zoom >= 2.5) resetZoom();
    else zoomTo(2.6, cx, cy);
  });

  // drag-to-pan when zoomed; a real drag suppresses the ensuing marker click
  let dragging = false;
  let startX = 0;
  let startY = 0;
  figureStage.addEventListener("pointerdown", (e) => {
    dragging = true;
    suppressClick = false;
    startX = e.clientX;
    startY = e.clientY;
  });
  figureStage.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (Math.abs(dx) + Math.abs(dy) > 4) suppressClick = true;
    if (zoom > 1) {
      panX += dx;
      panY += dy;
      startX = e.clientX;
      startY = e.clientY;
      clampPan();
      applyZoom();
    }
  });
  const endDrag = () => {
    dragging = false;
  };
  figureStage.addEventListener("pointerup", endDrag);
  figureStage.addEventListener("pointerleave", endDrag);

  function renderFigureView() {
    figureStage.innerHTML = renderFigure(state.view, state.gender);
    resetZoom();
    // localized aria labels, tooltips + active/selected state
    figureWrap.querySelectorAll<HTMLElement>(".marker[data-region]").forEach((m) => {
      const id = m.getAttribute("data-region")!;
      const partId = m.getAttribute("data-part");
      const info = markerInfo(id, partId);
      m.setAttribute("aria-label", info.title);
      m.classList.toggle(
        "selected",
        partId ? state.highlightPart === partId : state.region === id,
      );
      const tip = m.querySelector(".tip");
      if (tip) {
        tip.innerHTML = `<strong>${esc(info.title)}</strong>${
          info.sub ? `<span class="tip-sub">${esc(info.sub)}</span>` : ""
        }`;
      }
    });
    root
      .querySelectorAll<HTMLElement>(".view-btn")
      .forEach((b) => b.classList.toggle("active", b.dataset.view === state.view));
    root
      .querySelectorAll<HTMLElement>(".gender-btn")
      .forEach((b) =>
        b.classList.toggle("active", b.dataset.gender === state.gender),
      );
  }

  function partRow(id: string): string {
    const c = t().parts[id];
    if (!c) return "";
    const active = id === state.highlightPart ? " active" : "";
    return `<li class="part${active}" data-part="${id}">
      <span class="part-name">${esc(c.name)}</span>
      <span class="part-meaning">${esc(c.meaning)}</span>
    </li>`;
  }

  function renderRegionPanel(regionId: string): string {
    const loc = t();
    const label = loc.regions[regionId] ?? regionId;
    const parts = partsForRegion(regionId, state.gender);
    const hasGroups = parts.some((p) => p.group);
    let body: string;
    if (hasGroups) {
      body = GROUPS.map((g) => {
        const inGroup = parts.filter((p) => p.group === g);
        if (!inGroup.length) return "";
        return `<div class="group">
          <h3 class="group-title">${esc(loc.groups[g] ?? g)}</h3>
          <ul class="parts">${inGroup.map((p) => partRow(p.id)).join("")}</ul>
        </div>`;
      }).join("");
    } else {
      body = `<ul class="parts">${parts.map((p) => partRow(p.id)).join("")}</ul>`;
    }
    return `<div class="panel-head">
        <h2>${esc(label)}</h2>
        <span class="count">${parts.length} ${esc(loc.ui.partsInRegion)}</span>
      </div>${body}`;
  }

  function renderSearchPanel(): string {
    const loc = t();
    const q = state.query.trim().toLowerCase();
    const matches = PARTS.filter((p) => {
      if (!partMatchesGender(p, state.gender)) return false;
      const c = loc.parts[p.id];
      if (!c) return false;
      return (
        c.name.toLowerCase().includes(q) || c.meaning.toLowerCase().includes(q)
      );
    });
    if (!matches.length) {
      return `<p class="empty">${esc(loc.ui.noResults)}</p>`;
    }
    return `<ul class="parts results">${matches
      .map((p) => {
        const c = loc.parts[p.id]!;
        const region = loc.regions[p.region] ?? p.region;
        const active = p.id === state.highlightPart ? " active" : "";
        return `<li class="part${active}" data-part="${p.id}" data-goto-region="${p.region}">
          <span class="part-name">${esc(c.name)} <em class="region-tag">${esc(region)}</em></span>
          <span class="part-meaning">${esc(c.meaning)}</span>
        </li>`;
      })
      .join("")}</ul>`;
  }

  function renderPanel() {
    const loc = t();
    if (state.mode === "search") {
      panel.innerHTML = renderSearchPanel();
    } else if (state.mode === "region" && state.region) {
      panel.innerHTML = renderRegionPanel(state.region);
    } else {
      panel.innerHTML = `<p class="prompt">${esc(loc.ui.selectPrompt)}</p>`;
    }
    if (state.highlightPart) {
      const el = panel.querySelector(`[data-part="${state.highlightPart}"]`);
      el?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }

  function selectRegion(regionId: string, highlightPart: string | null = null) {
    const def = REGIONS.find((r) => r.id === regionId);
    if (def && def.views.length && !def.views.includes(state.view)) {
      state.view = def.views[0];
      renderFigureView();
    }
    state.mode = "region";
    state.region = regionId;
    state.highlightPart = highlightPart;
    syncSelectedHotspot();
    renderPanel();
    const hash = highlightPart
      ? `#region=${regionId}&part=${highlightPart}`
      : `#region=${regionId}`;
    history.replaceState(null, "", hash);
  }

  /** Open a region from a `#region=ID[&part=ID]` deep link, if present. */
  function applyHash() {
    const m = /region=([\w]+)(?:&part=([\w]+))?/.exec(location.hash);
    if (m && REGIONS.some((r) => r.id === m[1])) {
      selectRegion(m[1], m[2] ?? null);
    }
  }

  function syncSelectedHotspot() {
    figureWrap.querySelectorAll<HTMLElement>(".marker[data-region]").forEach((m) => {
      const partId = m.getAttribute("data-part");
      m.classList.toggle(
        "selected",
        partId
          ? state.highlightPart === partId
          : m.getAttribute("data-region") === state.region,
      );
    });
  }

  // ── events (delegated) ──────────────────────────────────────────────────
  root.addEventListener("click", (e) => {
    const el = e.target as HTMLElement;

    const zoomBtn = el.closest<HTMLElement>("[data-zoom]");
    if (zoomBtn) {
      const w = figureStage.clientWidth;
      const h = figureStage.clientHeight;
      const act = zoomBtn.dataset.zoom;
      if (act === "in") zoomTo(zoom * 1.5, w / 2, h / 2);
      else if (act === "out") zoomTo(zoom / 1.5, w / 2, h / 2);
      else resetZoom();
      return;
    }

    const lang = el.closest<HTMLElement>("[data-lang]");
    if (lang) {
      state.lang = lang.dataset.lang as LocaleCode;
      persistLocale(state.lang);
      renderLangs();
      updateTexts();
      renderFigureView();
      renderPanel();
      return;
    }

    const view = el.closest<HTMLElement>("[data-view]");
    if (view) {
      state.view = view.dataset.view as ViewName;
      renderFigureView();
      syncSelectedHotspot();
      return;
    }

    const gender = el.closest<HTMLElement>("[data-gender]");
    if (gender) {
      state.gender = gender.dataset.gender as Gender;
      renderFigureView();
      syncSelectedHotspot();
      renderPanel();
      return;
    }

    if (el.closest('[data-action="skin"]')) {
      selectRegion("skin");
      return;
    }

    const goto = el.closest<HTMLElement>("[data-goto-region]");
    if (goto) {
      selectRegion(goto.dataset.gotoRegion!, goto.dataset.part ?? null);
      return;
    }

    const hotspot = el.closest<HTMLElement>("[data-region]");
    if (hotspot) {
      if (suppressClick) {
        suppressClick = false;
        return;
      }
      selectRegion(
        hotspot.getAttribute("data-region")!,
        hotspot.getAttribute("data-part"),
      );
      return;
    }
  });

  search.addEventListener("input", () => {
    state.query = search.value;
    state.highlightPart = null;
    if (state.query.trim()) {
      state.mode = "search";
    } else {
      state.mode = state.region ? "region" : "prompt";
    }
    renderPanel();
  });

  // ── initial paint ────────────────────────────────────────────────────────
  renderLangs();
  updateTexts();
  renderFigureView();
  renderPanel();
  applyHash();
}
