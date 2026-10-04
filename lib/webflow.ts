// Comportamientos de la referencia que no son IX2: los módulos de webflow.js que usa la portada
// (enlaces "#", nav, vídeo de fondo, Lottie) y el custom code de sus embeds (Splide, SplitType + GSAP,
// buscador y maqueta móvil), portados con los mismos parámetros.
import Splide from "@splidejs/splide";
import { AutoScroll } from "@splidejs/splide-extension-auto-scroll";
import SplitType from "split-type";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Cleanup = () => void;

/** webflow.js: los enlaces con href="#" no navegan. */
export function initHashLinks(): Cleanup {
  const fn = (e: MouseEvent) => {
    const a = (e.target as Element).closest?.("a");
    if (a && a.getAttribute("href") === "#") e.preventDefault();
  };
  document.addEventListener("click", fn);
  return () => document.removeEventListener("click", fn);
}

/** webflow.js (w-nav): el botón alterna `w--open`; el menú en sí lo abren las interacciones IX2. */
export function initNavButton(): Cleanup {
  const btn = document.querySelector<HTMLElement>(".w-nav-button");
  if (!btn) return () => {};
  btn.setAttribute("aria-label", "Abrir menú");
  btn.setAttribute("role", "button");
  btn.setAttribute("tabindex", "0");
  btn.setAttribute("aria-controls", "w-nav-overlay-0");
  btn.setAttribute("aria-haspopup", "menu");
  btn.setAttribute("aria-expanded", "false");
  const toggle = () => {
    const open = btn.classList.toggle("w--open");
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  };
  const menu = document.querySelector<HTMLElement>(".navbar-menu");
  const followLink = (event: MouseEvent) => {
    if ((event.target as Element).closest("a") && btn.classList.contains("w--open")) btn.click();
  };
  const keyboard = (event: KeyboardEvent) => {
    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); btn.click(); }
  };
  const close = () => {
    if (window.innerWidth >= 992 && btn.classList.contains("w--open")) toggle();
  };
  btn.addEventListener("click", toggle);
  btn.addEventListener("keydown", keyboard);
  menu?.addEventListener("click", followLink);
  window.addEventListener("resize", close);
  return () => {
    btn.removeEventListener("click", toggle);
    btn.removeEventListener("keydown", keyboard);
    menu?.removeEventListener("click", followLink);
    window.removeEventListener("resize", close);
    btn.classList.remove("w--open");
  };
}

/** webflow.js (w-background-video): reproducción automática en silencio. React no escribe el atributo `muted`. */
export function initBackgroundVideos(): Cleanup {
  document.querySelectorAll<HTMLVideoElement>(".w-background-video video").forEach((v) => {
    v.muted = true;
    v.play().catch(() => {});
  });
  return () => {};
}

/** webflow.js (lottie): mismos ajustes del renderer que Webflow. */
export function initLottie(): Cleanup {
  let cancelled = false;
  const anims: { destroy(): void }[] = [];
  import("lottie-web/build/player/lottie_svg").then(({ default: lottie }) => {
    if (cancelled) return;
    document.querySelectorAll<HTMLElement>('[data-animation-type="lottie"]').forEach((el) => {
      const d = el.dataset;
      anims.push(
        lottie.loadAnimation({
          container: el,
          path: d.src,
          renderer: "svg",
          loop: d.loop === "1",
          autoplay: d.autoplay === "1",
          rendererSettings: {
            preserveAspectRatio: d.preserveAspectRatio || "xMidYMid meet",
            progressiveLoad: true,
            hideOnTransparent: true,
          },
        }),
      );
    });
  });
  return () => {
    cancelled = true;
    anims.forEach((a) => a.destroy());
  };
}

/**
 * Las dos filas de testimonios. La referencia carga Splide 3.2.2 con AutoScroll 0.5.3, que no son
 * compatibles: AutoScroll llama a `Live.disable`, `Arrows.update` y `Slides.update`, que no existen
 * en la 3.2.2. El bucle arranca, la fila 1 avanza media tarjeta (~4 s) y, en el primer cambio de
 * índice, `Slides.update` revienta y la marquesina se queda parada para siempre; la fila 2 da la
 * vuelta del bucle y se para en el acto. El arrastre tampoco funciona.
 * `TestimonialsShim` reproduce ese mismo punto de parada sin lanzar excepciones.
 * Para que se muevan como una marquesina de verdad: `MARQUEE_MOTION = true`.
 */
const MARQUEE_MOTION = false;

type SplideComponents = Record<string, Record<string, unknown> & { pause?: () => void }>;
const TestimonialsShim = (_splide: unknown, C: SplideComponents) => {
  C.Live ??= { disable() {} };
  C.Arrows.update ??= () => {};
  C.Pagination.update ??= () => {};
  if (!MARQUEE_MOTION) C.Slides.update = () => C.AutoScroll?.pause?.();
  else C.Slides.update ??= () => {};
  return {};
};

/** Custom code: los tres carruseles Splide (testimonios en dos filas opuestas y "That's not all..."). */
export function initSplide(): Cleanup {
  const sliders: Splide[] = [];
  const marquee = (selector: string, speed: number) => {
    const el = document.querySelector<HTMLElement>(selector);
    if (!el) return;
    const options = {
      type: "loop",
      autoWidth: true,
      height: "auto",
      drag: MARQUEE_MOTION ? "free" : false,
      arrows: false,
      pagination: false,
      label: "Testimonial Slider",
      reduceMotion: { speed: 0, rewindSpeed: 0, autoplay: "pause" },
      autoScroll: { speed, pauseOnHover: false },
      breakpoints: { 991: { autoScroll: { speed } }, 767: { autoScroll: { speed } } },
    };
    // El shim va antes que AutoScroll: Splide crea las extensiones en el orden de las claves.
    // La extensión trae su propia copia de los tipos de Splide: misma API, tipos distintos.
    sliders.push(new Splide(el, options as never).mount({ TestimonialsShim, AutoScroll } as never));
  };
  marquee(".testimonials", 0.8);
  marquee(".testimonials-alt", -0.8);

  document.querySelectorAll<HTMLElement>(".features").forEach((el) => {
    sliders.push(
      new Splide(el, {
        perPage: 3.2,
        perMove: 1,
        focus: 0,
        type: "slide",
        gap: "2em",
        arrows: "slider",
        pagination: "false",
        speed: 600,
        dragAngleThreshold: 30,
        autoWidth: false,
        rewind: false,
        rewindSpeed: 400,
        waitForTransition: false,
        updateOnMove: true,
        trimSpace: true,
        breakpoints: { 991: { perPage: 2.5 }, 767: { perPage: 1.5 }, 479: { perPage: 1.2 } },
      } as never).mount(),
    );
  });
  return () => sliders.forEach((s) => s.destroy(true));
}

/** Custom code: palabras partidas con SplitType y una máscara por palabra que se encoge con el scroll. */
export function initSplitWords(): Cleanup {
  gsap.registerPlugin(ScrollTrigger);
  const target = document.querySelector<HTMLElement>(".split-word");
  if (!target) return () => {};
  const split = new SplitType(".split-word", { types: "lines,words" });
  const masks: HTMLElement[] = [];
  document.querySelectorAll(".word").forEach((w) => {
    const m = document.createElement("div");
    m.className = "line-mask";
    w.appendChild(m);
    masks.push(m);
  });
  const tl = gsap.timeline({
    scrollTrigger: { trigger: ".split-word", start: "top center", end: "bottom center", scrub: 1 },
  });
  tl.to(masks, { width: "0%", duration: 1, stagger: 0.5 });
  return () => {
    tl.scrollTrigger?.kill();
    tl.kill();
    split.revert();
  };
}

/** Custom code: buscador que abre el popup con el texto escrito. */
export function initSearchPopup(): Cleanup {
  const inputField = document.querySelector<HTMLInputElement>('[fd-code="input"]');
  const button = document.querySelector<HTMLElement>('[fd-code="button"]');
  const popup = document.querySelector<HTMLElement>('[fd-code="popup"]');
  const searchPopupBox = document.querySelector<HTMLElement>(".search-popup-box");
  const inputText = document.querySelector<HTMLElement>('[fd-code="input-text"]');
  if (!inputField || !button || !popup || !searchPopupBox || !inputText) return () => {};
  const closeButton = popup.querySelector<HTMLButtonElement>("[data-close-search]");
  const useButton = popup.querySelector<HTMLAnchorElement>("[data-use-search]");

  button.style.pointerEvents = "none";
  button.style.opacity = "0.5";

  const openPopup = () => {
    popup.style.display = "flex";
    inputText.textContent = inputField.value;
    closeButton?.focus();
  };
  const closePopup = () => {
    popup.style.display = "none";
  };
  const dismiss = () => { closePopup(); inputField.focus(); };
  const useQuery = () => {
    window.dispatchEvent(new CustomEvent("hipoteca:consulta", { detail: inputField.value }));
    closePopup();
  };
  const dialogKey = (event: KeyboardEvent) => {
    if (event.key === "Escape") dismiss();
    if (event.key === "Tab") {
      if (event.shiftKey && document.activeElement === closeButton) { event.preventDefault(); useButton?.focus(); }
      else if (!event.shiftKey && document.activeElement === useButton) { event.preventDefault(); closeButton?.focus(); }
    }
  };
  const onInput = () => {
    const filled = inputField.value.trim() !== "";
    button.style.pointerEvents = filled ? "auto" : "none";
    button.style.opacity = filled ? "1" : "0.5";
  };
  const onClick = () => {
    if (inputField.value.trim() !== "") openPopup();
  };
  const onKey = (event: KeyboardEvent) => {
    if (event.key === "Enter" && inputField.value.trim() !== "") {
      event.preventDefault();
      openPopup();
    }
  };
  const onPopup = (event: MouseEvent) => {
    if (!searchPopupBox.contains(event.target as Node)) closePopup();
  };
  // El formulario de Webflow no se envía: el custom code solo usa el popup.
  const form = inputField.form;
  const onSubmit = (e: Event) => e.preventDefault();

  inputField.addEventListener("input", onInput);
  button.addEventListener("click", onClick);
  inputField.addEventListener("keydown", onKey);
  popup.addEventListener("click", onPopup);
  closeButton?.addEventListener("click", dismiss);
  useButton?.addEventListener("click", useQuery);
  popup.addEventListener("keydown", dialogKey);
  form?.addEventListener("submit", onSubmit);
  return () => {
    inputField.removeEventListener("input", onInput);
    button.removeEventListener("click", onClick);
    inputField.removeEventListener("keydown", onKey);
    popup.removeEventListener("click", onPopup);
    closeButton?.removeEventListener("click", dismiss);
    useButton?.removeEventListener("click", useQuery);
    popup.removeEventListener("keydown", dialogKey);
    form?.removeEventListener("submit", onSubmit);
  };
}

/** Custom code: en móvil (≤ 478 px) enseña la maqueta de iPhone o la de Android según el dispositivo. */
export function initMobileMockup(): Cleanup {
  if (window.innerWidth > 478) return () => {};
  const iPhoneMockup = document.querySelector<HTMLElement>("[fd-code='iphone-mockup']");
  const androidMockup = document.querySelector<HTMLElement>("[fd-code='android-mockup']");
  if (!iPhoneMockup || !androidMockup) return () => {};
  const ios = /iPad|iPhone|iPod/.test(navigator.userAgent);
  iPhoneMockup.style.display = ios ? "block" : "none";
  androidMockup.style.display = ios ? "none" : "block";
  return () => {};
}
