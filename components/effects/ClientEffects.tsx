"use client";

import { useEffect } from "react";
import Lenis from "lenis";

const REVEAL_SELECTORS = [
  ".hero-copy > *",
  ".mockup-wrap",
  ".section-header > *",
  ".problem-headline",
  ".problem-sub",
  ".problem-intro",
  ".problem-list li",
  ".problem-close",
  ".card",
  ".about-photo",
  ".about-text > *",
  ".ph-tile",
  ".members-card",
  ".pro-card",
  ".faq-item",
  ".footer-cta-wrap",
  ".footer-grid > *",
];

const HEADLINE_SELECTOR =
  ".hero-headline, .problem-headline, .section-header h2, .ph-header h2, .about-text h2, .footer-cta-wrap h2";

const SCRAMBLE_CHARS = "!<>-_\\/[]{}—=+*^?#$@%&|";

const PROMPTS = [
  {
    badge: "[ NOVO ]",
    niche: "MARKETING",
    title: "Plano de conteúdo mensal completo",
    body: "Aja como um estrategista de\nconteúdo sênior. Crie um plano\neditorial de 30 dias para o nicho\n[SEU NICHO], com 3 pilares de tema,\n4 formatos por semana e CTAs…",
  },
  {
    badge: "[ POPULAR ]",
    niche: "VENDAS",
    title: "Pitch de vendas em 3 frases",
    body: "Você é especialista em copy de\nvendas. Escreva um pitch curto\npara [PRODUTO/SERVIÇO] focado em\n[CLIENTE IDEAL]. 3 frases, sem hype,\ndireto ao ponto…",
  },
  {
    badge: "[ NOVO ]",
    niche: "FREELANCER",
    title: "Proposta comercial profissional",
    body: "Aja como freelancer sênior.\nEstruture uma proposta para\n[PROJETO] com escopo, prazo, valor\njustificado e condições. Tom\nconfiante, claro, sem floreios…",
  },
  {
    badge: "[ NOVO ]",
    niche: "RH",
    title: "Descrição de vaga objetiva",
    body: "Aja como recrutador sênior. Escreva\numa descrição de vaga para\n[CARGO] em [EMPRESA/SETOR]. Inclua\nresponsabilidades, requisitos\nessenciais e diferenciais…",
  },
];

export function ClientEffects() {
  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    const cleanups: Array<() => void> = [];

    // ---------- Header scroll state ----------
    const header = document.getElementById("site-header");
    const onHeaderScroll = () => {
      if (!header) return;
      const y = window.scrollY || window.pageYOffset;
      if (y > 400) header.classList.add("is-scrolled");
      else header.classList.remove("is-scrolled");
    };
    window.addEventListener("scroll", onHeaderScroll, { passive: true });
    onHeaderScroll();
    cleanups.push(() =>
      window.removeEventListener("scroll", onHeaderScroll),
    );

    // ---------- Lenis ----------
    let lenis: Lenis | null = null;
    if (!reduced) {
      try {
        lenis = new Lenis({
          duration: 1.05,
          easing: (t: number) => 1 - Math.pow(1 - t, 3),
          smoothWheel: true,
          wheelMultiplier: 1,
          touchMultiplier: 1.6,
        });
        let rafId = 0;
        const raf = (time: number) => {
          lenis?.raf(time);
          rafId = requestAnimationFrame(raf);
        };
        rafId = requestAnimationFrame(raf);
        cleanups.push(() => {
          cancelAnimationFrame(rafId);
          lenis?.destroy();
        });
      } catch {
        // fall back to native scroll
      }
    }

    // ---------- Reveal ----------
    const revealEls: Element[] = [];
    REVEAL_SELECTORS.forEach((sel) => {
      document
        .querySelectorAll(sel)
        .forEach((el) => revealEls.push(el));
    });
    revealEls.forEach((el) => el.classList.add("reveal"));

    const stagger = (parentSel: string, childSel: string) => {
      document.querySelectorAll(parentSel).forEach((parent) => {
        parent.querySelectorAll(childSel).forEach((kid, i) => {
          kid.classList.add(`reveal-${Math.min(i + 1, 9)}`);
        });
      });
    };
    stagger(".solution-grid", ".card");
    stagger(".problem-list", "li");
    stagger(".hero-bullets", "li");
    stagger(".faq-list", ".faq-item");
    stagger(".members-list", "li");
    stagger(".ph-track", ".ph-tile");

    if (reduced || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("in"));
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: "0px 0px -8% 0px" },
      );
      revealEls.forEach((el) => io.observe(el));

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const vh = window.innerHeight;
          revealEls.forEach((el) => {
            if (el.classList.contains("in")) return;
            const r = el.getBoundingClientRect();
            if (r.top < vh * 0.95 && r.bottom > 0) el.classList.add("in");
          });
        });
      });
      const safetyTimer = window.setTimeout(() => {
        revealEls.forEach((el) => el.classList.add("in"));
      }, 1800);
      cleanups.push(() => {
        io.disconnect();
        window.clearTimeout(safetyTimer);
      });
    }

    // ---------- Split text ----------
    const splitText = (el: Element) => {
      if (el.classList.contains("split-text")) return;
      const nodes = Array.from(el.childNodes);
      el.textContent = "";
      let wordIdx = 0;
      nodes.forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          const tokens = (node.textContent ?? "").split(/(\s+)/);
          tokens.forEach((tok) => {
            if (tok === "") return;
            if (/^\s+$/.test(tok)) {
              el.appendChild(document.createTextNode(" "));
            } else {
              const word = document.createElement("span");
              word.className = "word";
              const inner = document.createElement("span");
              inner.textContent = tok;
              inner.style.setProperty("--i", String(wordIdx++));
              word.appendChild(inner);
              el.appendChild(word);
            }
          });
        } else {
          el.appendChild(node.cloneNode(true));
        }
      });
      el.classList.add("split-text");
    };

    document.querySelectorAll(HEADLINE_SELECTOR).forEach(splitText);

    if ("IntersectionObserver" in window && !reduced) {
      const splitIO = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              splitIO.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
      );
      const splitEls = document.querySelectorAll(".split-text");
      splitEls.forEach((el) => splitIO.observe(el));

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const vh = window.innerHeight;
          splitEls.forEach((el) => {
            if (el.classList.contains("in")) return;
            const r = el.getBoundingClientRect();
            if (r.top < vh * 0.95 && r.bottom > 0) el.classList.add("in");
          });
        });
      });
      const splitSafety = window.setTimeout(() => {
        splitEls.forEach((el) => el.classList.add("in"));
      }, 1800);
      cleanups.push(() => {
        splitIO.disconnect();
        window.clearTimeout(splitSafety);
      });
    } else {
      document
        .querySelectorAll(".split-text")
        .forEach((el) => el.classList.add("in"));
    }

    // ---------- Spotlight ----------
    const spotlight = document.querySelectorAll(".card, .members-card, .pro-card");
    const onMove = (e: Event, el: Element) => {
      const me = e as MouseEvent;
      const r = (el as HTMLElement).getBoundingClientRect();
      (el as HTMLElement).style.setProperty("--mx", `${me.clientX - r.left}px`);
      (el as HTMLElement).style.setProperty("--my", `${me.clientY - r.top}px`);
    };
    const spotlightHandlers: Array<[Element, (e: Event) => void]> = [];
    spotlight.forEach((el) => {
      const h = (e: Event) => onMove(e, el);
      el.addEventListener("mousemove", h);
      spotlightHandlers.push([el, h]);
    });
    cleanups.push(() => {
      spotlightHandlers.forEach(([el, h]) =>
        el.removeEventListener("mousemove", h),
      );
    });

    // ---------- Holographic card ----------
    if (!reduced) {
      const holo = document.querySelector(".footer-cta-wrap.holo");
      if (holo) {
        const MAX_TILT = 4;
        let raf: number | null = null;
        let lastEvent: MouseEvent | null = null;

        const update = () => {
          raf = null;
          if (!lastEvent) return;
          const r = (holo as HTMLElement).getBoundingClientRect();
          const x = lastEvent.clientX - r.left;
          const y = lastEvent.clientY - r.top;
          const cx = r.width / 2;
          const cy = r.height / 2;
          const rx = -((y - cy) / cy) * MAX_TILT;
          const ry = ((x - cx) / cx) * MAX_TILT;
          const px = (x / r.width) * 100;
          const py = (y / r.height) * 100;
          const el = holo as HTMLElement;
          el.style.setProperty("--mx", `${px}%`);
          el.style.setProperty("--my", `${py}%`);
          el.style.setProperty("--bg-x", `${px}%`);
          el.style.setProperty("--bg-y", `${py}%`);
          el.style.transform = `perspective(1200px) rotateX(${rx.toFixed(
            2,
          )}deg) rotateY(${ry.toFixed(2)}deg)`;
        };

        const onHoloMove = (e: Event) => {
          lastEvent = e as MouseEvent;
          if (!raf) raf = requestAnimationFrame(update);
        };
        const onHoloLeave = () => {
          lastEvent = null;
          if (raf) {
            cancelAnimationFrame(raf);
            raf = null;
          }
          const el = holo as HTMLElement;
          el.style.transform =
            "perspective(1200px) rotateX(0deg) rotateY(0deg)";
          el.style.setProperty("--mx", "50%");
          el.style.setProperty("--my", "50%");
          el.style.setProperty("--bg-x", "50%");
          el.style.setProperty("--bg-y", "50%");
        };
        holo.addEventListener("mousemove", onHoloMove);
        holo.addEventListener("mouseleave", onHoloLeave);
        cleanups.push(() => {
          holo.removeEventListener("mousemove", onHoloMove);
          holo.removeEventListener("mouseleave", onHoloLeave);
        });
      }
    }

    // ---------- Marquee loop (clone children) ----------
    document.querySelectorAll("[data-marquee-loop]").forEach((track) => {
      if (track.getAttribute("data-marquee-cloned") === "1") return;
      const items = Array.from(track.children);
      items.forEach((item) => track.appendChild(item.cloneNode(true)));
      track.setAttribute("data-marquee-cloned", "1");
    });

    // ---------- Portfolio horizontal pinned ----------
    const section = document.querySelector(".portfolio-horizontal") as
      | HTMLElement
      | null;
    const track = section?.querySelector(".ph-track") as HTMLElement | null;
    const progressBar = section?.querySelector(
      ".ph-progress-bar",
    ) as HTMLElement | null;

    if (section && track) {
      let isDesktop = false;
      let trackWidth = 0;
      let vh = 0;
      let overflowX = 0;
      let sectionHeight = 0;
      let ticking = false;

      const measure = () => {
        isDesktop = window.innerWidth >= 1024 && !reduced;
        if (!isDesktop) {
          section.style.height = "";
          track.style.transform = "";
          progressBar?.style.setProperty("--p", "0");
          return;
        }
        vh = window.innerHeight;
        trackWidth = track.scrollWidth;
        overflowX = Math.max(0, trackWidth - window.innerWidth);
        sectionHeight = vh + overflowX;
        section.style.height = `${sectionHeight}px`;
      };

      const update = () => {
        ticking = false;
        if (!isDesktop) return;
        const rect = section.getBoundingClientRect();
        const scrolled = -rect.top;
        const max = sectionHeight - vh;
        const progress = max > 0 ? Math.max(0, Math.min(1, scrolled / max)) : 0;
        const tx = progress * overflowX;
        track.style.transform = `translate3d(${-tx}px, 0, 0)`;
        progressBar?.style.setProperty("--p", String(progress));
      };

      const onPhScroll = () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      };
      const onResize = () => {
        measure();
        update();
      };
      window.addEventListener("resize", onResize);
      window.addEventListener("load", onResize);
      window.addEventListener("scroll", onPhScroll, { passive: true });
      measure();
      update();
      cleanups.push(() => {
        window.removeEventListener("resize", onResize);
        window.removeEventListener("load", onResize);
        window.removeEventListener("scroll", onPhScroll);
      });
    }

    // ---------- Hero bracket parallax ----------
    if (!reduced) {
      const tl = document.querySelector(".hero-bracket.tl") as
        | HTMLElement
        | null;
      const br = document.querySelector(".hero-bracket.br") as
        | HTMLElement
        | null;
      let ticking = false;
      const update = () => {
        const y = window.scrollY || 0;
        if (y > 1200) {
          ticking = false;
          return;
        }
        if (tl) tl.style.transform = `translate3d(0, ${y * 0.18}px, 0)`;
        if (br) br.style.transform = `translate3d(0, ${-y * 0.12}px, 0)`;
        ticking = false;
      };
      const onParallax = () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      };
      window.addEventListener("scroll", onParallax, { passive: true });
      cleanups.push(() => window.removeEventListener("scroll", onParallax));
    }

    // ---------- Prompt card scramble ----------
    if (!reduced) {
      const card = document.querySelector(".prompt-card");
      if (card) {
        const titleEl = card.querySelector(".prompt-card-title");
        const snippetEl = card.querySelector(".prompt-snippet");
        const nicheEl = card.querySelector(".prompt-card-niche");
        const badgeEl = card.querySelector(".badge");

        const rand = (s: string) =>
          s.charAt(Math.floor(Math.random() * s.length));

        const scramble = (
          el: Element,
          newText: string,
          duration: number,
        ) => {
          const oldText = el.textContent ?? "";
          const len = Math.max(oldText.length, newText.length);
          const start = performance.now();
          const frame = (now: number) => {
            const t = Math.min((now - start) / duration, 1);
            let out = "";
            for (let i = 0; i < newText.length; i++) {
              const ch = newText[i];
              if (ch === "\n" || ch === " ") {
                out += ch;
                continue;
              }
              const local = (t - (i / len) * 0.45) / 0.55;
              if (local < 0) {
                out += rand(SCRAMBLE_CHARS);
              } else if (local < 1) {
                out += Math.random() < 0.55 ? rand(SCRAMBLE_CHARS) : ch;
              } else {
                out += ch;
              }
            }
            el.textContent = out;
            if (t < 1) requestAnimationFrame(frame);
          };
          requestAnimationFrame(frame);
        };

        let idx = 0;
        const swap = () => {
          idx = (idx + 1) % PROMPTS.length;
          const p = PROMPTS[idx];
          if (badgeEl) scramble(badgeEl, p.badge, 500);
          if (nicheEl) scramble(nicheEl, p.niche, 550);
          if (titleEl) scramble(titleEl, p.title, 750);
          if (snippetEl) scramble(snippetEl, p.body, 900);
        };
        const swapInterval = window.setInterval(swap, 5400);
        cleanups.push(() => window.clearInterval(swapInterval));
      }
    }

    // ---------- Custom cursor ----------
    if (fine && !reduced) {
      const cursor = document.querySelector(".cursor") as HTMLElement | null;
      const bL = cursor?.querySelector(".b-l") as HTMLElement | null;
      const bR = cursor?.querySelector(".b-r") as HTMLElement | null;

      if (cursor && bL && bR) {
        document.documentElement.classList.add("cursor-ready");

        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        let hoverEl: HTMLElement | null = null;
        const hoverTargets =
          "a, button, summary, .ph-tile, .card, .faq-item summary, .members-card .btn, .pro-card .btn";

        const stateL = { x: mouseX - 12, y: mouseY - 8, size: 18 };
        const stateR = { x: mouseX + 4, y: mouseY - 8, size: 18 };
        const targetL = { x: stateL.x, y: stateL.y, size: 18 };
        const targetR = { x: stateR.x, y: stateR.y, size: 18 };

        const defaultTargets = () => {
          targetL.x = mouseX - 14;
          targetL.y = mouseY - 9;
          targetL.size = 18;
          targetR.x = mouseX + 6;
          targetR.y = mouseY - 9;
          targetR.size = 18;
        };

        const computeHoverTargets = (el: HTMLElement) => {
          const r = el.getBoundingClientRect();
          const size = Math.min(Math.max(r.height * 0.85, 22), 64);
          const brWidth = size * 0.35;
          const gap = 4;
          const yCenter = r.top + (r.height - size) / 2 + size * 0.05;
          targetL.x = r.left - brWidth - gap;
          targetL.y = yCenter;
          targetL.size = size;
          targetR.x = r.right + gap;
          targetR.y = yCenter;
          targetR.size = size;
        };

        const onMouseMove = (e: MouseEvent) => {
          mouseX = e.clientX;
          mouseY = e.clientY;
          if (!hoverEl) defaultTargets();
        };
        window.addEventListener("mousemove", onMouseMove);

        const bound: HTMLElement[] = [];
        const bind = () => {
          document.querySelectorAll(hoverTargets).forEach((node) => {
            const el = node as HTMLElement;
            if (el.dataset.cursorBound) return;
            el.dataset.cursorBound = "1";
            const onEnter = () => {
              hoverEl = el;
            };
            const onLeave = () => {
              if (hoverEl === el) hoverEl = null;
            };
            el.addEventListener("mouseenter", onEnter);
            el.addEventListener("mouseleave", onLeave);
            bound.push(el);
          });
        };
        bind();

        const lerp = 0.22;
        let rafId = 0;
        const tick = () => {
          if (hoverEl && document.contains(hoverEl)) {
            computeHoverTargets(hoverEl);
          } else if (hoverEl) {
            hoverEl = null;
            defaultTargets();
          }
          stateL.x += (targetL.x - stateL.x) * lerp;
          stateL.y += (targetL.y - stateL.y) * lerp;
          stateL.size += (targetL.size - stateL.size) * lerp;
          stateR.x += (targetR.x - stateR.x) * lerp;
          stateR.y += (targetR.y - stateR.y) * lerp;
          stateR.size += (targetR.size - stateR.size) * lerp;
          bL.style.transform = `translate3d(${stateL.x}px, ${stateL.y}px, 0)`;
          bL.style.fontSize = `${stateL.size}px`;
          bR.style.transform = `translate3d(${stateR.x}px, ${stateR.y}px, 0)`;
          bR.style.fontSize = `${stateR.size}px`;
          rafId = requestAnimationFrame(tick);
        };
        rafId = requestAnimationFrame(tick);

        const onOut = (e: MouseEvent) => {
          if (!e.relatedTarget) cursor.style.opacity = "0";
        };
        const onOver = () => {
          cursor.style.opacity = "1";
        };
        window.addEventListener("mouseout", onOut);
        window.addEventListener("mouseover", onOver);

        cleanups.push(() => {
          cancelAnimationFrame(rafId);
          window.removeEventListener("mousemove", onMouseMove);
          window.removeEventListener("mouseout", onOut);
          window.removeEventListener("mouseover", onOver);
          document.documentElement.classList.remove("cursor-ready");
        });
      }
    }

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return null;
}
