
"use client";

import { useEffect } from "react";

const CSS = `
body .sr-hide {
  opacity: 0;
  translate: 0 30px;
  filter: blur(8px);
  transition:
    opacity 850ms cubic-bezier(.22,.61,.36,1) var(--sr-d, 0ms),
    translate 850ms cubic-bezier(.22,.61,.36,1) var(--sr-d, 0ms),
    scale 850ms cubic-bezier(.22,.61,.36,1) var(--sr-d, 0ms),
    filter 850ms ease var(--sr-d, 0ms);
}

body .sr-off {
  transition: none !important;
}

body .sr-img {
  scale: .96;
}

body .sr-sec {
  filter: none;
  translate: 0 40px;
}

body .sr-hide.sr-in {
  opacity: 1;
  translate: 0 0;
  scale: 1;
  filter: none;
}

@media (prefers-reduced-motion: reduce) {
  body .sr-hide {
    opacity: 1;
    translate: none;
    scale: 1;
    filter: none;
    transition: none;
  }
}
`;

const ITEMS =
  "h1,h2,h3,h4,h5,p,img,picture,figure,blockquote,button";

const animated = (el, root) => {
  for (let n = el; n && n !== root; n = n.parentElement) {
    const s = n.style;

    if (
      s &&
      (s.transform ||
        s.opacity ||
        s.filter ||
        s.position === "fixed")
    ) {
      return true;
    }

    if (n.hasAttribute?.("data-rv-skip")) return true;
  }

  return false;
};

export function setupReveal(root) {
  const batch = [];

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const el = entry.target;

        if (entry.isIntersecting) {
          el.classList.add("sr-in");
        } else {
          el.classList.remove("sr-in");
        }
      });
    },
    {
      threshold: 0.01,
      rootMargin: "0px 0px -4% 0px",
    }
  );

  const mark = (el, cls, index) => {
    if (el.hasAttribute("data-rv")) return;

    el.setAttribute("data-rv", "1");
    el.classList.add("sr-hide", "sr-off", cls);
    el.style.setProperty(
      "--sr-d",
      `${Math.min(index, 4) * 75}ms`
    );

    batch.push(el);
    observer.observe(el);
  };

  const scan = () => {
    Array.from(root.children).forEach((el) => {
      if (
        el.hasAttribute("data-rv") ||
        el.hasAttribute("data-rv-skip") ||
        ["STYLE", "CANVAS", "SCRIPT"].includes(el.tagName)
      ) {
        return;
      }

      const cs = getComputedStyle(el);

      if (
        cs.position === "fixed" ||
        cs.display === "contents" ||
        animated(el, root)
      ) {
        return;
      }

      mark(el, "sr-sec", 0);
    });

    const counts = new Map();

    root.querySelectorAll(ITEMS).forEach((el) => {
      if (el.hasAttribute("data-rv") || animated(el, root)) {
        return;
      }

      const rect = el.getBoundingClientRect();

      if (rect.width < 10 || rect.height < 6) return;

      const parent = el.parentElement;
      const index = counts.get(parent) || 0;

      counts.set(parent, index + 1);

      const isImage = /^(IMG|PICTURE|FIGURE)$/.test(el.tagName);

      mark(el, isImage ? "sr-img" : "sr-item", index);
    });
  };

  const flush = () => {
    if (!batch.length) return;

    void root.offsetWidth;

    batch.splice(0).forEach((el) => {
      el.classList.remove("sr-off");
    });
  };

  let mutationTimer;

  const mutationObserver = new MutationObserver(() => {
    clearTimeout(mutationTimer);

    mutationTimer = setTimeout(() => {
      scan();
      flush();
    }, 200);
  });

  scan();
  flush();

  mutationObserver.observe(root, {
    childList: true,
    subtree: true,
  });

  return () => {
    clearTimeout(mutationTimer);
    mutationObserver.disconnect();
    observer.disconnect();

    root.querySelectorAll("[data-rv]").forEach((el) => {
      el.classList.remove(
        "sr-hide",
        "sr-off",
        "sr-in",
        "sr-sec",
        "sr-img",
        "sr-item"
      );

      el.removeAttribute("data-rv");
      el.style.removeProperty("--sr-d");
    });
  };
}

export default function ScrollReveal({ active = true }) {
  useEffect(() => {
    if (!active) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const root = document.querySelector("[data-rv-root]");

    if (!root) return;

    let cleanup;

    const timer = setTimeout(() => {
      cleanup = setupReveal(root);
    }, 60);

    return () => {
      clearTimeout(timer);
      cleanup?.();
    };
  }, [active]);

  return <style>{CSS}</style>;
}
