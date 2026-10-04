// Mini-motor IX2: reproduce las interacciones de Webflow de la referencia a partir de sus propios
// datos (lib/ix2-home.json, extraídos de webflow.js). Sigue la semántica del motor original:
// - el grupo 0 de una lista con `useFirstGroupAsInitialState` se aplica al cargar y, al dispararse,
//   la reproducción empieza en el grupo 1;
// - los grupos van en serie (el siguiente arranca cuando acaba el ítem más largo del anterior);
// - las animaciones continuas suavizan el parámetro por fotograma con un factor max(1 - smoothing, 0.01);
// - el transform se compone siempre como translate3d() scale3d() rotateX() rotateY() rotateZ() skew().
import raw from "./ix2-home.json";

type Target = { self?: boolean; rel?: "CHILDREN" | "SIBLINGS" | "PARENT" | "IMMEDIATE_CHILDREN"; wid?: string; sel?: string };
type Item = {
  type: string;
  t: Target;
  d: number;
  delay: number;
  ease: string;
  xValue?: number;
  yValue?: number;
  zValue?: number;
  xUnit?: string;
  yUnit?: string;
  zUnit?: string;
  value?: number | string;
  unit?: string;
  widthValue?: number;
  heightValue?: number;
  widthUnit?: string;
  heightUnit?: string;
  globalSwatchId?: string;
  rValue?: number;
  gValue?: number;
  bValue?: number;
  aValue?: number;
};
type Keyframe = { k: number; items: Item[] };
type ParamGroup = { id: string; type: string; keyframes: Keyframe[] };
type List = { initial: boolean; groups?: Item[][]; params?: ParamGroup[] };
type EventConfig = {
  scrollOffsetValue?: number | null;
  scrollOffsetUnit?: string | null;
  delay?: number | null;
};
type ContinuousConfig = {
  continuousParameterGroupId: string;
  smoothing?: number;
  restingState?: number;
  selectedAxis?: string;
  basedOn?: string;
  reverse?: boolean;
};
type Ev = {
  id: string;
  type: string;
  target: { page?: boolean; wid?: string; sel?: string };
  mq: string[];
  config: EventConfig | ContinuousConfig[];
  list: string | null;
  stop: string | null;
  once: boolean;
};

const DATA = raw as unknown as { events: Ev[]; lists: Record<string, List> };

/* ---------------------------------------------------------------- easing */

function bezier(x1: number, y1: number, x2: number, y2: number) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const sx = (t: number) => ((ax * t + bx) * t + cx) * t;
  const sy = (t: number) => ((ay * t + by) * t + cy) * t;
  const dx = (t: number) => (3 * ax * t + 2 * bx) * t + cx;
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i++) {
      const e = sx(t) - x;
      if (Math.abs(e) < 1e-6) return sy(t);
      const d = dx(t);
      if (Math.abs(d) < 1e-6) break;
      t -= e / d;
    }
    let lo = 0, hi = 1;
    t = x;
    while (lo < hi) {
      const v = sx(t);
      if (Math.abs(v - x) < 1e-6) break;
      if (x > v) lo = t; else hi = t;
      t = (hi - lo) / 2 + lo;
      if (hi - lo < 1e-7) break;
    }
    return sy(t);
  };
}

const p = Math.pow;
const EASE: Record<string, (t: number) => number> = {
  "": (t) => t,
  linear: (t) => t,
  ease: bezier(0.25, 0.1, 0.25, 1),
  easeIn: bezier(0.42, 0, 1, 1),
  easeOut: bezier(0, 0, 0.58, 1),
  easeInOut: bezier(0.42, 0, 0.58, 1),
  inQuad: (t) => p(t, 2),
  outQuad: (t) => -(p(t - 1, 2) - 1),
  inOutQuad: (t) => ((t /= 0.5) < 1 ? 0.5 * p(t, 2) : -0.5 * ((t -= 2) * t - 2)),
  inCubic: (t) => p(t, 3),
  outCubic: (t) => p(t - 1, 3) + 1,
  inOutCubic: (t) => ((t /= 0.5) < 1 ? 0.5 * p(t, 3) : 0.5 * (p(t - 2, 3) + 2)),
  inQuart: (t) => p(t, 4),
  outQuart: (t) => -(p(t - 1, 4) - 1),
  inOutQuart: (t) => ((t /= 0.5) < 1 ? 0.5 * p(t, 4) : -0.5 * ((t -= 2) * p(t, 3) - 2)),
  inQuint: (t) => p(t, 5),
  outQuint: (t) => p(t - 1, 5) + 1,
  inOutQuint: (t) => ((t /= 0.5) < 1 ? 0.5 * p(t, 5) : 0.5 * (p(t - 2, 5) + 2)),
  inSine: (t) => -Math.cos(t * (Math.PI / 2)) + 1,
  outSine: (t) => Math.sin(t * (Math.PI / 2)),
  inOutSine: (t) => -0.5 * (Math.cos(Math.PI * t) - 1),
  inExpo: (t) => (t === 0 ? 0 : p(2, 10 * (t - 1))),
  outExpo: (t) => (t === 1 ? 1 : -p(2, -10 * t) + 1),
  inOutExpo: (t) =>
    t === 0 ? 0 : t === 1 ? 1 : (t /= 0.5) < 1 ? 0.5 * p(2, 10 * (t - 1)) : 0.5 * (-p(2, -10 * --t) + 2),
  inCirc: (t) => -(Math.sqrt(1 - t * t) - 1),
  outCirc: (t) => Math.sqrt(1 - p(t - 1, 2)),
  inOutCirc: (t) => ((t /= 0.5) < 1 ? -0.5 * (Math.sqrt(1 - t * t) - 1) : 0.5 * (Math.sqrt(1 - (t -= 2) * t) + 1)),
  inBack: (t) => t * t * (2.70158 * t - 1.70158),
  outBack: (t) => (t -= 1) * t * (2.70158 * t + 1.70158) + 1,
};
const ease = (name: string) => EASE[name] ?? EASE[""];

/* ------------------------------------------------------------ media query */

// Mismos cortes que el sitio Webflow: main ≥ 992, medium 768–991, small 480–767, tiny ≤ 479.
function mediaKey(): string {
  const w = window.innerWidth;
  if (w >= 992) return "main";
  if (w >= 768) return "medium";
  if (w >= 480) return "small";
  return "tiny";
}

/* ------------------------------------------------------- estado por elemento */

type Vec = { x?: number; y?: number; z?: number; xu?: string; yu?: string; zu?: string };
type TKind = "MOVE" | "SCALE" | "ROTATE" | "SKEW";
const T_DEFAULT: Record<TKind, number> = { MOVE: 0, SCALE: 1, ROTATE: 0, SKEW: 0 };

type ElState = { t: Partial<Record<TKind, Vec>>; opacity?: number; colors: Record<string, number[]> };
let states = new WeakMap<Element, ElState>();
const touched = new Map<HTMLElement, string | null>(); // style original para poder deshacer
const st = (el: Element) => {
  let s = states.get(el);
  if (!s) states.set(el, (s = { t: {}, colors: {} }));
  return s;
};
const remember = (el: HTMLElement) => {
  if (!touched.has(el)) touched.set(el, el.getAttribute("style"));
};

const unit = (u?: string) => (u ? u.toLowerCase() : "");

function renderTransform(el: HTMLElement) {
  const s = st(el).t;
  const v = (k: TKind, axis: "x" | "y" | "z") => s[k]?.[axis] ?? T_DEFAULT[k];
  const u = (k: TKind, axis: "xu" | "yu" | "zu") => unit(s[k]?.[axis]);
  const tr =
    `translate3d(${v("MOVE", "x")}${u("MOVE", "xu")}, ${v("MOVE", "y")}${u("MOVE", "yu")}, ${v("MOVE", "z")}${u("MOVE", "zu")}) ` +
    `scale3d(${v("SCALE", "x")}, ${v("SCALE", "y")}, ${v("SCALE", "z")}) ` +
    `rotateX(${v("ROTATE", "x")}${u("ROTATE", "xu")}) rotateY(${v("ROTATE", "y")}${u("ROTATE", "yu")}) rotateZ(${v("ROTATE", "z")}${u("ROTATE", "zu")}) ` +
    `skew(${v("SKEW", "x")}${u("SKEW", "xu")}, ${v("SKEW", "y")}${u("SKEW", "yu")})`;
  remember(el);
  el.style.transform = tr;
  const preserve = s.MOVE?.z !== undefined || s.SCALE?.z !== undefined || s.ROTATE?.x !== undefined || s.ROTATE?.y !== undefined;
  if (preserve) el.style.transformStyle = "preserve-3d";
}

const COLOR_PROP: Record<string, "backgroundColor" | "borderColor" | "color"> = {
  STYLE_BACKGROUND_COLOR: "backgroundColor",
  STYLE_BORDER: "borderColor",
  STYLE_TEXT_COLOR: "color",
};

function parseColor(c: string): number[] {
  const m = c.match(/rgba?\(([^)]+)\)/);
  if (!m) return [0, 0, 0, 0];
  const a = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
  return [a[0], a[1], a[2], a[3] ?? 1];
}
let swatchCache: Record<string, number[]> = {};
function swatch(name: string): number[] | null {
  if (swatchCache[name]) return swatchCache[name];
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  if (!raw) return null;
  // Resolver cualquier formato (#hex, rgb, nombre) pasando por el navegador.
  const probe = document.createElement("i");
  probe.style.color = raw;
  document.body.appendChild(probe);
  const c = parseColor(getComputedStyle(probe).color);
  probe.remove();
  return (swatchCache[name] = c);
}
function itemColor(it: Item): number[] {
  if (it.globalSwatchId) {
    const s = swatch(it.globalSwatchId);
    if (s) return s;
  }
  return [it.rValue ?? 0, it.gValue ?? 0, it.bValue ?? 0, it.aValue ?? 1];
}

/* --------------------------------------------- canales: origen, destino, pintar */

type Values = Record<string, number>;
type Channel = {
  key: string; // una animación activa por elemento y canal
  origin(el: HTMLElement): Values;
  dest(el: HTMLElement, it: Item): Values;
  render(el: HTMLElement, v: Values, it: Item): void;
};

const tKind = (type: string): TKind | null =>
  type === "TRANSFORM_MOVE" ? "MOVE" : type === "TRANSFORM_SCALE" ? "SCALE" : type === "TRANSFORM_ROTATE" ? "ROTATE" : type === "TRANSFORM_SKEW" ? "SKEW" : null;

function channelFor(it: Item): Channel | null {
  const kind = tKind(it.type);
  if (kind) {
    return {
      key: it.type,
      origin: (el) => {
        const s = st(el).t[kind] ?? {};
        return { x: s.x ?? T_DEFAULT[kind], y: s.y ?? T_DEFAULT[kind], z: s.z ?? T_DEFAULT[kind] };
      },
      dest: (_el, i) => {
        const v: Values = {};
        if (i.xValue != null) v.x = i.xValue;
        if (i.yValue != null) v.y = i.yValue;
        if (i.zValue != null) v.z = i.zValue;
        return v;
      },
      render: (el, v, i) => {
        const s = st(el).t;
        const cur = (s[kind] = { ...(s[kind] ?? {}) });
        if ("x" in v) cur.x = v.x;
        if ("y" in v) cur.y = v.y;
        if ("z" in v) cur.z = v.z;
        if (i.xUnit !== undefined) cur.xu = i.xUnit;
        if (i.yUnit !== undefined) cur.yu = i.yUnit;
        if (i.zUnit !== undefined) cur.zu = i.zUnit;
        renderTransform(el);
      },
    };
  }
  if (it.type === "STYLE_OPACITY") {
    return {
      key: it.type,
      origin: (el) => ({ v: st(el).opacity ?? parseFloat(getComputedStyle(el).opacity) }),
      dest: (_el, i) => ({ v: Number(i.value) }),
      render: (el, v, i) => {
        st(el).opacity = v.v;
        remember(el);
        el.style.opacity = `${v.v}${i.unit ?? ""}`;
      },
    };
  }
  if (it.type === "STYLE_SIZE") {
    // AUTO en Webflow = el tamaño que da el CSS sin el estilo en línea (no `auto`), medido con offset*.
    const measure = (el: HTMLElement, prop: "width" | "height") => {
      const prev = el.style[prop];
      el.style[prop] = "";
      const v = prop === "width" ? el.offsetWidth : el.offsetHeight;
      el.style[prop] = prev;
      return v;
    };
    return {
      key: it.type,
      origin: (el) => {
        const cs = getComputedStyle(el);
        return { w: parseFloat(cs.width) || 0, h: parseFloat(cs.height) || 0 };
      },
      dest: (el, i) => {
        const v: Values = {};
        if (i.widthUnit === "AUTO") v.w = measure(el, "width");
        else if (i.widthValue != null) v.w = i.widthValue;
        if (i.heightUnit === "AUTO") v.h = measure(el, "height");
        else if (i.heightValue != null) v.h = i.heightValue;
        return v;
      },
      render: (el, v, i) => {
        remember(el);
        const u = (x?: string) => (!x || x === "AUTO" ? "px" : x.toLowerCase());
        if ("w" in v) el.style.width = `${v.w}${u(i.widthUnit)}`;
        if ("h" in v) el.style.height = `${v.h}${u(i.heightUnit)}`;
      },
    };
  }
  const cprop = COLOR_PROP[it.type];
  if (cprop) {
    return {
      key: it.type,
      origin: (el) => {
        const c = st(el).colors[cprop] ?? parseColor(getComputedStyle(el)[cprop]);
        return { r: c[0], g: c[1], b: c[2], a: c[3] };
      },
      dest: (_el, i) => {
        const c = itemColor(i);
        return { r: c[0], g: c[1], b: c[2], a: c[3] };
      },
      render: (el, v) => {
        st(el).colors[cprop] = [v.r, v.g, v.b, v.a];
        remember(el);
        const r = Math.round(v.r), g = Math.round(v.g), b = Math.round(v.b);
        el.style[cprop] = v.a >= 1 ? `rgb(${r},${g},${b})` : `rgba(${r},${g},${b},${v.a})`;
      },
    };
  }
  return null;
}

/* --------------------------------------------------------------- objetivos */

function resolve(t: Target, evEl: Element | null): HTMLElement[] {
  if (t.self) return evEl ? [evEl as HTMLElement] : [];
  const sel = t.wid ? `[data-w-id="${t.wid}"]` : t.sel;
  if (!sel) return [];
  const all = [...document.querySelectorAll<HTMLElement>(sel)];
  if (!t.rel) return all;
  if (!evEl) return [];
  switch (t.rel) {
    case "CHILDREN": // Node.contains() incluye al propio elemento, igual que en Webflow
      return all.filter((e) => evEl.contains(e));
    case "IMMEDIATE_CHILDREN":
      return all.filter((e) => e.parentElement === evEl);
    case "SIBLINGS":
      return all.filter((e) => e !== evEl && e.parentElement === evEl.parentElement);
    case "PARENT": {
      let p = evEl.parentElement;
      while (p) {
        if (p.matches(sel)) return [p];
        p = p.parentElement;
      }
      return [];
    }
  }
  return all;
}

/* ------------------------------------------------------------- reproducción */

type Tween = { el: HTMLElement; ch: Channel; it: Item; from: Values; to: Values; start: number; dur: number; owner: Run };
type Pending = { at: number; el: HTMLElement; it: Item; owner: Run };
type Run = { eventId: string; evEl: Element | null; cancelled: boolean };

let tweens: Tween[] = [];
let pending: Pending[] = [];
let runs: Run[] = [];

// cleanupHTMLElement de IX2: al acabar, las medidas AUTO se quitan del estilo en línea.
function cleanup(el: HTMLElement, it: Item) {
  if (it.type !== "STYLE_SIZE") return;
  if (it.widthUnit === "AUTO") el.style.width = "";
  if (it.heightUnit === "AUTO") el.style.height = "";
}

function applyInstant(el: HTMLElement, it: Item) {
  if (it.type === "GENERAL_DISPLAY") {
    remember(el);
    el.style.display = String(it.value);
    return;
  }
  const ch = channelFor(it);
  if (!ch) return;
  const to = ch.dest(el, it);
  tweens = tweens.filter((t) => !(t.el === el && t.ch.key === ch.key));
  ch.render(el, to, it);
  cleanup(el, it);
}

function startItem(el: HTMLElement, it: Item, owner: Run, now: number) {
  if (it.type === "GENERAL_DISPLAY" || it.d <= 0) {
    applyInstant(el, it);
    return;
  }
  const ch = channelFor(it);
  if (!ch) return;
  // Una sola animación viva por elemento y canal: la nueva sustituye a la anterior.
  tweens = tweens.filter((t) => !(t.el === el && t.ch.key === ch.key));
  const from = ch.origin(el);
  const to = ch.dest(el, it);
  tweens.push({ el, ch, it, from, to, start: now, dur: it.d, owner });
}

function cancelEvent(eventId: string, evEl: Element | null) {
  for (const r of runs) if (r.eventId === eventId && (evEl === null || r.evEl === evEl)) r.cancelled = true;
  runs = runs.filter((r) => !r.cancelled);
  pending = pending.filter((pp) => !pp.owner.cancelled);
  tweens = tweens.filter((t) => !t.owner.cancelled);
}

function playList(ev: Ev, evEl: Element | null) {
  const list = ev.list ? DATA.lists[ev.list] : null;
  if (!list?.groups?.length) return;
  if (ev.stop) cancelEvent(ev.stop, null);
  cancelEvent(ev.id, evEl);
  const run: Run = { eventId: ev.id, evEl, cancelled: false };
  runs.push(run);
  const now = performance.now();
  let t0 = 0;
  for (let g = list.initial ? 1 : 0; g < list.groups.length; g++) {
    const items = list.groups[g];
    let longest = 0;
    for (const it of items) {
      const dur = it.type === "GENERAL_DISPLAY" ? 0 : it.d;
      longest = Math.max(longest, it.delay + dur);
      for (const el of resolve(it.t, evEl)) pending.push({ at: now + t0 + it.delay, el, it, owner: run });
    }
    t0 += longest;
  }
}

function applyInitial(ev: Ev, evEl: Element | null) {
  const list = ev.list ? DATA.lists[ev.list] : null;
  if (!list?.initial || !list.groups?.length) return;
  for (const it of list.groups[0]) for (const el of resolve(it.t, evEl)) applyInstant(el, it);
}

/* ---------------------------------------------------- animaciones continuas */

type Track = { frames: { it: Item; k: number }[]; els: HTMLElement[] };
type Cont = {
  ev: Ev;
  evEl: Element | null;
  tracks: Track[];
  smoothing: number;
  resting: number;
  target: number | null; // null = el parámetro nunca se ha fijado: salta al reposo sin suavizar
  pos: number;
  rendered: number;
};
let conts: Cont[] = [];

const WILL_CHANGE: Record<string, string> = { TRANSFORM_MOVE: "transform", TRANSFORM_SCALE: "transform", TRANSFORM_ROTATE: "transform", TRANSFORM_SKEW: "transform", STYLE_BACKGROUND_COLOR: "background" };

// Agrupa los fotogramas clave por objetivo + tipo de acción: cada pareja es una pista independiente.
function buildTracks(group: ParamGroup, evEl: Element | null): Track[] {
  const map = new Map<string, Track>();
  for (const kf of group.keyframes)
    for (const it of kf.items) {
      const key = JSON.stringify(it.t) + "|" + it.type;
      if (!map.has(key)) map.set(key, { frames: [], els: resolve(it.t, evEl) });
      map.get(key)!.frames.push({ it, k: kf.k });
    }
  const tracks = [...map.values()];
  tracks.forEach((t) => t.frames.sort((a, b) => a.k - b.k));
  return tracks;
}

function renderContinuous(c: Cont) {
  const at = c.pos * 100;
  for (const { frames: track, els } of c.tracks) {
    let a = track[0], b = track[0], f = 0;
    if (at <= track[0].k) {
      a = b = track[0];
    } else if (at >= track[track.length - 1].k) {
      a = b = track[track.length - 1];
    } else {
      for (let i = 1; i < track.length; i++)
        if (at <= track[i].k) {
          a = track[i - 1];
          b = track[i];
          // El tramo usa el easing del fotograma de ORIGEN (medido en la referencia: vídeo flotante 50 % → 55 %).
          f = ease(a.it.ease)((at - a.k) / (b.k - a.k));
          break;
        }
    }
    const ch = channelFor(b.it);
    if (!ch) continue;
    for (const el of els) {
      const va = ch.dest(el, a.it);
      const vb = ch.dest(el, b.it);
      const v: Values = {};
      for (const k of Object.keys(vb)) v[k] = (va[k] ?? vb[k]) + (vb[k] - (va[k] ?? vb[k])) * f;
      ch.render(el, v, b.it);
      const wc = WILL_CHANGE[b.it.type];
      if (wc && !el.style.willChange.includes(wc)) el.style.willChange = el.style.willChange ? `${el.style.willChange}, ${wc}` : wc;
    }
  }
}

/* ------------------------------------------------------------------ eventos */

const scrollInfo = () => {
  const d = document.documentElement;
  return { top: window.scrollY, height: d.scrollHeight, client: d.clientHeight, width: d.clientWidth };
};

function isVisible(el: Element, cfg: EventConfig) {
  const { client, width } = scrollInfo();
  const off = cfg.scrollOffsetUnit === "PX" ? cfg.scrollOffsetValue ?? 0 : (client * (cfg.scrollOffsetValue || 0)) / 100;
  const r = el.getBoundingClientRect();
  return !(r.left > width || r.right < 0 || r.top > client - off || r.bottom < off);
}

export function startIx2(): () => void {
  const mq = mediaKey();
  const active = DATA.events.filter((e) => e.mq.includes(mq));
  const offs: (() => void)[] = [];
  const on = (t: EventTarget, type: string, fn: EventListener, opts?: AddEventListenerOptions) => {
    t.addEventListener(type, fn, opts);
    offs.push(() => t.removeEventListener(type, fn, opts));
  };
  const evElements = (ev: Ev): Element[] =>
    ev.target.page ? [document.documentElement] : [...document.querySelectorAll(ev.target.wid ? `[data-w-id="${ev.target.wid}"]` : ev.target.sel!)];
  const evElOf = (ev: Ev, el: Element) => (ev.target.page ? null : el);

  // 1) Estados iniciales (grupo 0) antes de enlazar nada.
  for (const ev of active) for (const el of evElements(ev)) applyInitial(ev, evElOf(ev, el));

  // 2) Disparadores.
  const visState = new Map<string, { visible?: boolean; triggered?: boolean }>();
  const dirState = new Map<string, { percentTop?: number; scrollingDown?: boolean; anchorTop?: number; inBounds?: boolean } | null>();
  const pageStart: Ev[] = [];

  // Clics: un solo listener por elemento. Si el elemento tiene "second click", los clics alternan
  // CLICK / SECOND_CLICK; si no, cada clic es CLICK. (Con un contador por listener, el navegador
  // vacía las microtareas entre listeners y el mismo clic abría y cerraba el menú.)
  const clickEvents = new Map<Element, Ev[]>();
  for (const ev of active)
    if (ev.type === "MOUSE_CLICK" || ev.type === "MOUSE_SECOND_CLICK")
      for (const el of evElements(ev)) clickEvents.set(el, [...(clickEvents.get(el) ?? []), ev]);
  for (const [el, evs] of clickEvents) {
    const alternate = evs.some((e) => e.type === "MOUSE_SECOND_CLICK");
    let count = 0;
    on(el, "click", () => {
      const which = alternate && count % 2 === 1 ? "MOUSE_SECOND_CLICK" : "MOUSE_CLICK";
      count++;
      for (const ev of evs) if (ev.type === which) playList(ev, el);
    });
  }

  for (const ev of active) {
    const list = ev.list ? DATA.lists[ev.list] : null;
    switch (ev.type) {
      case "PAGE_START":
        pageStart.push(ev);
        break;
      case "MOUSE_OVER":
      case "MOUSE_OUT":
        for (const el of evElements(ev)) on(el, ev.type === "MOUSE_OVER" ? "mouseenter" : "mouseleave", () => playList(ev, el));
        break;
      case "SCROLL_INTO_VIEW":
      case "SCROLL_OUT_OF_VIEW":
        evElements(ev).forEach((el, i) => visState.set(ev.id + ":" + i, {}));
        break;
      case "PAGE_SCROLL_UP":
      case "PAGE_SCROLL_DOWN":
        dirState.set(ev.id, null);
        break;
      case "PAGE_SCROLL":
      case "SCROLLING_IN_VIEW":
      case "MOUSE_MOVE":
        for (const cfg of ev.config as ContinuousConfig[]) {
          const group = list?.params?.find((pg) => pg.id === cfg.continuousParameterGroupId);
          if (!group) continue;
          for (const el of evElements(ev)) {
            const c: Cont = {
              ev,
              evEl: evElOf(ev, el),
              tracks: buildTracks(group, evElOf(ev, el)),
              smoothing: (cfg.smoothing ?? 0) / 100,
              resting: (cfg.restingState ?? 0) / 100,
              target: null,
              pos: 0,
              rendered: -1,
            };
            conts.push(c);
            if (ev.type === "MOUSE_MOVE") {
              const axisX = cfg.selectedAxis === "X_AXIS";
              on(el, "mousemove", (e) => {
                const me = e as MouseEvent;
                const r = el.getBoundingClientRect();
                let v = axisX ? (me.clientX - r.left) / r.width : (me.clientY - r.top) / r.height;
                if (cfg.reverse) v = 1 - v;
                c.target = v;
              });
              on(el, "mouseleave", () => (c.target = c.resting));
            }
          }
        }
        break;
    }
  }

  const onScroll = () => {
    const { top, height, client } = scrollInfo();
    for (const ev of active) {
      if (ev.type === "SCROLL_INTO_VIEW" || ev.type === "SCROLL_OUT_OF_VIEW") {
        evElements(ev).forEach((el, i) => {
          const key = ev.id + ":" + i;
          const prev = visState.get(key) ?? {};
          if (ev.once && prev.triggered) return;
          const visible = isVisible(el, ev.config as EventConfig);
          const changed = prev.visible === undefined ? visible : visible !== prev.visible;
          const next = { ...prev, visible };
          if (changed && (ev.type === "SCROLL_INTO_VIEW") === visible) {
            playList(ev, el);
            next.triggered = true;
          }
          visState.set(key, next);
        });
      } else if (ev.type === "PAGE_SCROLL_UP" || ev.type === "PAGE_SCROLL_DOWN") {
        // Igual que IX2: porcentaje con dos decimales, ancla en cada cambio de sentido y margen opcional.
        const cfg = ev.config as EventConfig;
        const f = height - client;
        const g = Number((top / f).toFixed(2));
        const t = dirState.get(ev.id) ?? {};
        if (t.percentTop === g) continue;
        const off = (cfg.scrollOffsetUnit === "PX" ? cfg.scrollOffsetValue ?? 0 : (client * (cfg.scrollOffsetValue || 0)) / 100) / f;
        let down: boolean | undefined;
        let changed = false;
        let anchor = 0;
        if (t) {
          down = t.percentTop === undefined ? false : g > t.percentTop;
          changed = t.scrollingDown !== down;
          anchor = changed ? g : t.anchorTop ?? g;
        }
        const inBounds = ev.type === "PAGE_SCROLL_DOWN" ? g >= anchor + off : g <= anchor - off;
        const next = { percentTop: g, inBounds, anchorTop: anchor, scrollingDown: down };
        if (inBounds && (changed || inBounds !== t.inBounds)) {
          if (ev.type === "PAGE_SCROLL_DOWN" ? next.scrollingDown : !next.scrollingDown) playList(ev, null);
        }
        dirState.set(ev.id, next);
      }
    }
    for (const c of conts) {
      if (c.ev.type === "PAGE_SCROLL") {
        const v = top / (height - client);
        c.target = Math.min(1, Math.max(0, v));
      } else if (c.ev.type === "SCROLLING_IN_VIEW" && c.evEl) {
        const r = c.evEl.getBoundingClientRect();
        const f = Math.min(client + r.height, height);
        c.target = Math.min(Math.max(0, client - r.top), f) / f;
      }
    }
  };
  on(window, "scroll", onScroll, { passive: true });
  on(window, "resize", onScroll);

  // 3) Bucle de render: tweens discretos + suavizado de los continuos.
  let raf = 0;
  const tick = (now: number) => {
    if (pending.length) {
      const due = pending.filter((pp) => pp.at <= now && !pp.owner.cancelled);
      pending = pending.filter((pp) => pp.at > now && !pp.owner.cancelled);
      for (const pp of due) startItem(pp.el, pp.it, pp.owner, now);
    }
    if (tweens.length) {
      const done: Tween[] = [];
      for (const tw of tweens) {
        const k = Math.min(1, (now - tw.start) / tw.dur);
        const e = ease(tw.it.ease)(k);
        const v: Values = {};
        for (const key of Object.keys(tw.to)) {
          const from = tw.from[key] ?? tw.to[key];
          v[key] = from + (tw.to[key] - from) * e;
        }
        tw.ch.render(tw.el, v, tw.it);
        if (k >= 1) {
          cleanup(tw.el, tw.it);
          done.push(tw);
        }
      }
      if (done.length) tweens = tweens.filter((t) => !done.includes(t));
    }
    for (const c of conts) {
      const target = c.target ?? c.resting;
      const m = c.target === null ? 1 : Math.max(1 - c.smoothing, 0.01);
      const delta = target - c.pos;
      c.pos = Math.abs(delta) < 1e-5 ? target : c.pos + delta * m;
      if (c.pos !== c.rendered) {
        renderContinuous(c);
        c.rendered = c.pos;
      }
    }
    raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);

  document.documentElement.classList.add("w-mod-ix");
  for (const ev of pageStart) playList(ev, null);
  onScroll();

  // 4) Si cambia el tramo de media query, Webflow reinicia el motor desde cero.
  const onResize = () => {
    if (mediaKey() !== mq) {
      stop();
      restart = startIx2();
    }
  };
  let restart: (() => void) | null = null;
  window.addEventListener("resize", onResize);

  const stop = () => {
    cancelAnimationFrame(raf);
    offs.forEach((f) => f());
    window.removeEventListener("resize", onResize);
    tweens = [];
    pending = [];
    runs = [];
    conts = [];
    for (const [el, style] of touched) {
      if (style === null) el.removeAttribute("style");
      else el.setAttribute("style", style);
    }
    touched.clear();
    states = new WeakMap();
    swatchCache = {};
    document.documentElement.classList.remove("w-mod-ix");
  };
  return () => {
    if (restart) restart();
    else stop();
  };
}
