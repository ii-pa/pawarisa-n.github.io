/* Shared behaviour for every page */

/* Local preview only: when the site is opened from the computer (file://),
   refresh the open tab whenever js/dev-reload-stamp.js changes.
   Does nothing on the published website. */
if (location.protocol === "file:") {
  let lastStamp = null;
  window.__devReload = (stamp) => {
    if (lastStamp === null) lastStamp = stamp;
    else if (stamp !== lastStamp) location.reload();
  };
  setInterval(() => {
    const s = document.createElement("script");
    s.src = "js/dev-reload-stamp.js?" + Date.now();
    s.onload = s.onerror = () => s.remove();
    document.head.appendChild(s);
  }, 1000);
}

function frameHTML(work, cls = "") {
  let media = "";
  if (work.video) {
    // muted + playsinline are required for autoplay in browsers
    const vStyle = (work.zoom ? `transform: scale(${work.zoom});` : "") + (work.position ? `object-position: ${work.position};` : "") + (work.vstyle || "");
    media = `<video src="${work.video}"${work.fill ? ' class="fill"' : ""} autoplay muted loop playsinline preload="metadata" aria-label="${work.title}"${
      vStyle ? ` style="${vStyle}"` : ""}></video>`;
  } else if (work.image) {
    // data.js `zoom` (e.g. 1.2 = 20% closer) zooms the picture inside its frame, same as for videos
    const iStyle = (work.zoom ? `transform: scale(${work.zoom});` : "") + (work.position ? `object-position: ${work.position};` : "");
    media = `<img src="${work.image}" alt="${work.title}" loading="lazy"${
      iStyle ? ` style="${iStyle}"` : ""}>`;
  }
  return `<div class="frame ${cls}">${media}</div>`;
}

/* Speaker icons for the sound button (muted / sound on) */
const SPEAKER_BODY = `<path d="M3 9.5h3.5L11 5.5v13L6.5 14.5H3z" fill="currentColor" stroke="none"/>`;
const SPEAKER_MUTED = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">${SPEAKER_BODY}<path d="M15.5 9.5l5 5M20.5 9.5l-5 5"/></svg>`;
const SPEAKER_ON = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">${SPEAKER_BODY}<path d="M14.5 9a4 4 0 0 1 0 6"/><path d="M17 6.5a7.5 7.5 0 0 1 0 11"/></svg>`;

/* Home "Selected Works": the projects listed in SELECTED (data.js), in that order */
function selectedWorks() {
  if (typeof SELECTED === "undefined") return WORKS.filter((w) => w.featured && !w.hidden);
  return SELECTED.map((id) => WORKS.find((w) => w.id === id)).filter((w) => w && !w.hidden);
}

/* Card picture: a still (cover image, or the video's first frame) — the video only plays while the mouse is over the card */
function cardFrameHTML(work, type) {
  const still = work.coverImage || (!work.coverVideo && !work.video ? work.image : "");
  const vid = work.coverVideo || work.video;
  const pos = work.coverPosition ? `object-position: ${work.coverPosition};` : "";
  // coverZoom (e.g. 1.2 = 20% closer) zooms the card picture/video; set as --zoom so the hover zoom still works on top
  // coverZoomHome: a different zoom used only on the home "Selected Works" (portrait) cards
  const z = type === "portrait" && work.coverZoomHome ? work.coverZoomHome : work.coverZoom;
  const zoom = z ? ` style="--zoom: ${z}"` : "";
  let media = still ? `<img src="${still}" alt="${work.title}" loading="lazy"${pos ? ` style="${pos}"` : ""}>` : "";
  if (vid) {
    // with a still underneath: nothing loads until hover. Without one: the first frame shows as the still.
    media += `<video class="hover-video fill${still ? " over-still" : ""}" ${
      still ? `data-src="${vid}" preload="none"` : `src="${vid}#t=0.001" preload="metadata"`
    } muted loop playsinline aria-label="${work.title}"${pos ? ` style="${pos}"` : ""}></video>`;
  }
  return `<div class="frame"${zoom}>${media}</div>`;
}

/* Hover a card → its video plays; leave → it pauses and the still shows again */
function initHoverVideos() {
  // Phones / tablets (no mouse to hover): cards that have no still picture play their video by themselves,
  // muted — otherwise iPhone Safari would show an empty box
  if (window.matchMedia && window.matchMedia("(hover: none)").matches) {
    document.querySelectorAll("video.hover-video:not(.over-still)").forEach((v) => {
      v.autoplay = true;
      v.play().catch(() => {});
    });
    return;
  }
  document.addEventListener("mouseover", (e) => {
    const card = e.target.closest && e.target.closest(".card-portrait, .card-landscape");
    if (!card || card.contains(e.relatedTarget)) return;
    const v = card.querySelector("video.hover-video");
    if (!v) return;
    if (v.dataset.src && !v.src) v.src = v.dataset.src;
    v.play().then(() => v.classList.add("playing")).catch(() => {});
  });
  document.addEventListener("mouseout", (e) => {
    const card = e.target.closest && e.target.closest(".card-portrait, .card-landscape");
    if (!card || card.contains(e.relatedTarget)) return;
    const v = card.querySelector("video.hover-video");
    if (!v) return;
    v.pause();
    v.classList.remove("playing");
  });
}

function cardHTML(work, type) {
  return `
    <a class="card-${type} reveal" href="${
      type === "portrait"
        ? (work.selectedPage || `project.html?id=${encodeURIComponent(work.id)}&from=home`)   // home gallery → its selected page
        : `project.html?id=${encodeURIComponent(work.id)}`
    }">
      ${cardFrameHTML(work, type)}
      <div class="card-meta"><span class="title">${work.title}</span><span class="year">${work.year}</span></div>
    </a>`;
}

/* Hamburger menu */
function initMenu() {
  const btn = document.querySelector(".menu-btn");
  if (!btn) return;
  // dimmed area beside the half-screen menu; clicking it closes the menu
  const backdrop = document.createElement("div");
  backdrop.className = "menu-backdrop";
  document.body.appendChild(backdrop);
  backdrop.addEventListener("click", () => {
    document.body.classList.remove("menu-open");
    btn.setAttribute("aria-expanded", "false");
  });
  btn.addEventListener("click", () => {
    const open = document.body.classList.toggle("menu-open");
    btn.setAttribute("aria-expanded", open);
  });
  document.querySelectorAll(".menu-overlay a").forEach((a) =>
    a.addEventListener("click", () => document.body.classList.remove("menu-open"))
  );
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") document.body.classList.remove("menu-open");
  });
}

/* Fade-in on scroll */
function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("in"));
    return;
  }
  // Fade IN when an element comes onto the screen, fade OUT again when it
  // scrolls off the top or bottom (the outer 8% of the screen), every time.
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => en.target.classList.toggle("in", en.isIntersecting)),
    { rootMargin: "-8% 0px -8% 0px", threshold: 0 }
  );
  // Gallery cards (dragged left / right) fade in ONCE and then stay put, so they
  // never fade or drop down while being dragged sideways.
  const ioOnce = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("in"); ioOnce.unobserve(en.target); }
      }),
    { threshold: 0 }
  );
  els.forEach((el) => (el.closest(".carousel") ? ioOnce : io).observe(el));
}

/* Home page 1 on touch screens: slide left / right = twist the boxes (js/hero-boxes.js),
   slide up = go down to the next section (the introduction text). */
function initHeroSwipe() {
  const hero = document.querySelector(".hero");
  const next = hero && hero.nextElementSibling;
  if (!hero || !next) return;
  let startX = 0, startY = 0, tracking = false;
  hero.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "touch") return;
    tracking = true; startX = e.clientX; startY = e.clientY;
  });
  const end = (e) => {
    if (!tracking) return;
    tracking = false;
    const dx = e.clientX - startX, dy = startY - e.clientY;   // dy > 0: finger moved up
    if (dy > 40 && dy > Math.abs(dx)) {
      window.scrollTo({ top: next.getBoundingClientRect().top + window.scrollY, behavior: "smooth" });
    }
  };
  hero.addEventListener("pointerup", end);
  hero.addEventListener("pointercancel", () => { tracking = false; });
}

/* Home page 1: the video + logo fade to black as you scroll down from it */
function initHeroFade() {
  const hero = document.querySelector(".hero");
  if (!hero) return;
  const update = () => {
    const p = Math.min(1, Math.max(0, window.scrollY / (hero.offsetHeight * 0.8)));
    hero.style.opacity = String(1 - p);
  };
  window.addEventListener("scroll", update, { passive: true });
  update();
}

/* Page-to-page: fade the page out before going to another page of the site,
   and fade each page in when it opens. */
function initPageFade() {
  document.addEventListener("click", (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest("a[href]");
    if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return;
    // same page, just jumping to a section: no fade
    if (url.pathname === location.pathname && url.search === location.search) return;
    e.preventDefault();
    document.documentElement.classList.add("page-leaving");
    setTimeout(() => { location.href = a.href; }, 350);
  });
  // black cover used for the fade-out (fading the page itself can flash white)
  const cover = document.createElement("div");
  cover.className = "page-cover";
  document.body.appendChild(cover);
  // coming back with the browser Back button: make sure the page is visible again
  window.addEventListener("pageshow", () => document.documentElement.classList.remove("page-leaving"));
}


/* Drag the "Selected Works" gallery left and right.
   Mouse: click and drag (with a little glide after letting go).
   Touch screens and trackpads: swipe sideways as normal. */
function initDragGallery(section, track) {
  const hint = section.querySelector(".scroll-hint");
  let down = false, moved = false, startX = 0, startScroll = 0;
  let lastX = 0, lastT = 0, velocity = 0, glide = 0;

  function placeHint() {
    // "Slide to explore" sits in the gap above the gallery (10% below its middle)
    if (hint) hint.style.top = `${track.offsetTop * 0.55}px`;
  }

  track.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    cancelAnimationFrame(glide);
    down = true; moved = false;
    startX = lastX = e.clientX; lastT = performance.now();
    startScroll = track.scrollLeft; velocity = 0;
  });

  window.addEventListener("pointermove", (e) => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (!moved && Math.abs(dx) > 5) { moved = true; track.classList.add("dragging"); }
    if (!moved) return;
    track.scrollLeft = startScroll - dx;
    const now = performance.now();
    velocity = (e.clientX - lastX) / Math.max(1, now - lastT);   // px per ms
    lastX = e.clientX; lastT = now;
  });

  window.addEventListener("pointerup", () => {
    if (!down) return;
    down = false;
    track.classList.remove("dragging");
    // short glide in the direction of the drag
    let v = velocity * 16;
    const step = () => {
      if (Math.abs(v) < 0.5) return;
      track.scrollLeft -= v;
      v *= 0.92;
      glide = requestAnimationFrame(step);
    };
    glide = requestAnimationFrame(step);
  });

  // a drag should not count as a click on a card
  track.addEventListener("click", (e) => { if (moved) { e.preventDefault(); moved = false; } }, true);
  track.addEventListener("dragstart", (e) => e.preventDefault());

  window.addEventListener("resize", placeHint);
  window.addEventListener("load", placeHint);
  placeHint();
}



/* Fill in name / email wherever data-site="..." is used */
function fillSite() {
  document.querySelectorAll("[data-site]").forEach((el) => {
    const key = el.dataset.site;
    if (key === "email") el.href = `mailto:${SITE.email}`;
    else if (key === "instagram") el.href = SITE.instagram;
    else el.textContent = SITE[key];
  });
}

document.addEventListener("DOMContentLoaded", () => {
  fillSite();
  initMenu();

  // Home carousel
  const carousel = document.getElementById("carousel");
  if (carousel) {
    carousel.innerHTML = selectedWorks().map((w) => cardHTML(w, "portrait")).join("");
    initDragGallery(document.getElementById("works-scroll"), carousel);
  }

  // Works in one All Work section, in that section's `order` (data.js); unlisted ones go last
  const worksIn = (cat) => {
    const items = WORKS.filter((w) => !w.hidden && (w.category === cat.id || (w.alsoIn || []).includes(cat.id)));   // hidden: true → left out
    const order = cat.order || [];
    const rank = (w) => (order.includes(w.id) ? order.indexOf(w.id) : order.length);
    return items.map((w, i) => ({ w, i })).sort((a, b) => rank(a.w) - rank(b.w) || a.i - b.i).map((x) => x.w);
  };

  // All-work page
  const groups = document.getElementById("work-groups");
  if (groups) {
    groups.innerHTML = CATEGORIES.map((cat) => {
      const items = worksIn(cat);
      if (!items.length && !cat.showEmpty) return "";   // empty sections are hidden unless showEmpty
      return `
        <section class="work-group" id="${cat.id}">
          <h2>${cat.title}</h2>
          <div class="grid">${items.map((w) => cardHTML(w, "landscape")).join("")}</div>
        </section>`;
    }).join("");
    // Remember where you were when you open a project (its section + the scroll position)
    groups.addEventListener("click", (e) => {
      const card = e.target.closest(".card-landscape");
      const section = card && card.closest(".work-group");
      if (!section) return;
      try { sessionStorage.setItem("workSpot", JSON.stringify({ id: section.id, y: window.scrollY })); } catch (err) {}
    });
    // Links like work.html#moving-image jump to that section once it's built.
    // Coming "Back" to the section you opened a project from → the exact spot you left.
    if (location.hash) {
      const id = location.hash.slice(1);
      const target = document.getElementById(id);
      let spot = null;
      try { spot = JSON.parse(sessionStorage.getItem("workSpot") || "null"); } catch (err) {}
      if (target) requestAnimationFrame(() => {
        // jump straight there (no smooth glide); written this way so it also works in older Safari (Mac / iPhone)
        const html = document.documentElement, before = html.style.scrollBehavior;
        html.style.scrollBehavior = "auto";
        if (spot && spot.id === id) {
          window.scrollTo(0, spot.y);
          try { sessionStorage.removeItem("workSpot"); } catch (err) {}   // used once
        }
        else target.scrollIntoView();
        html.style.scrollBehavior = before;
      });
    }
  }

  // Detail page
  const detail = document.getElementById("detail");
  if (detail) {
    const params = new URLSearchParams(location.search);
    // Selected-work pages (e.g. ShiftT_SelectedPage.html) name their project in data-project.
    const isSelected = detail.hasAttribute("data-selected");
    const id = detail.dataset.project || params.get("id");
    // Opened from the home gallery? Then show "Back" instead of "All work".
    // "step" counts how many project pages have been visited since leaving home.
    const fromHome = isSelected || params.get("from") === "home";
    const step = Math.max(1, parseInt(params.get("step") || "1", 10));
    // Selected pages step through the selected (featured) works only
    // Selected pages step through the selected works; All Work pages step through
    // every project in the same order as the All Work page (section by section)
    const list = isSelected
      ? selectedWorks()
      : CATEGORIES.flatMap((c) => worksIn(c).filter((x) => x.category === c.id));
    const pageFor = (x) =>
      isSelected && x.selectedPage
        ? `${x.selectedPage}?step=${step + 1}`
        : `project.html?id=${x.id}${fromHome ? `&from=home&step=${step + 1}` : ""}`;
    const i = Math.max(0, list.findIndex((x) => x.id === id));
    const w = list[i];
    const prev = list[(i - 1 + list.length) % list.length];
    const next = list[(i + 1) % list.length];
    document.title = `${w.title} — ${SITE.name}`;
    // A detail with more than 5 lines (e.g. a long Collaborator list) shows the first 5 + "See more"
    const rows = Object.entries(w.details || {})
      .map(([k, v]) => {
        const lines = String(v).split(/<br\s*\/?>/i);
        if (lines.length <= 5) return `<tr><th>${k}</th><td>${v}</td></tr>`;
        return `<tr><th>${k}</th><td>${lines.slice(0, 5).join("<br>")}<span class="more-lines" hidden><br>${lines.slice(5).join("<br>")}</span>
          <button class="see-more" type="button" aria-expanded="false">See more (+${lines.length - 5})</button></td></tr>`;
      }).join("");
    detail.innerHTML = `
      <div class="detail-body">   <!-- pictures + text; the pinned text can't slide past the end of this box (so it stops before Back / Previous / Next) -->
      <div class="reveal media-wrap"${w.mediaScale ? ` style="--media-scale: ${w.mediaScale}"` : ""}>
        ${/* every picture / video frame on a project page is 16:9 (see "16:9 everywhere" in style.css) */
          w.layout === "portrait-pair"
          ? /* the video, then any extra pictures (empty "" entries are skipped) */
            `${frameHTML(w)}
             ${(w.extras || []).filter(Boolean).map((src) => `<div class="frame stack"><img src="${src}" alt="${w.title}"></div>`).join("")}`
          : w.layout === "image-over-video"
          ? /* photo on top, video (with sound + scrub bar) underneath */
            `<div class="frame stack"><img src="${w.image}" alt="${w.title}"></div>
             ${frameHTML({ video: w.video, title: w.title }, "below")}`
          : w.layout === "gallery"
          ? /* one 16:9 frame; ‹ › arrows (or swipe / keyboard arrows) flip through w.images */
            `${/* pictures shown above the gallery (w.lead): "path" fills the 16:9 frame, { src, contain: true } shows it whole on black */
               (w.lead || []).map((it) => {
                 const src = typeof it === "string" ? it : it.src;
                 return `<div class="frame stack${it.contain ? " contain" : ""}"><img src="${src}" alt="${w.title}"></div>`;
               }).join("")}
             <div class="frame gallery">
               <img src="${w.images[0]}" alt="${w.title} — picture 1 of ${w.images.length}">
             </div>
             <div class="gal-nav">   <!-- arrows sit outside the frame (left / right of it), page number under it -->
               <button class="gal-btn gal-prev" type="button" aria-label="Previous picture">&#8249;</button>
               <span class="gal-count">1 / ${w.images.length}</span>
               <button class="gal-btn gal-next" type="button" aria-label="Next picture">&#8250;</button>
             </div>
             ${/* pictures shown below the gallery (w.after): same format as w.lead */
               (w.after || []).map((it) => {
                 const src = typeof it === "string" ? it : it.src;
                 return `<div class="frame stack${it.contain ? " contain" : ""}"><img src="${src}" alt="${w.title}"></div>`;
               }).join("")}`
          : w.layout === "image-stack"
          ? /* several photos stacked one under another, each at its own shape */
            /* each entry: "path" (or { src: "path" }) → a 16:9 frame */
            (w.images || []).map((it) => {
              const src = typeof it === "string" ? it : it.src;
              return `<div class="frame stack"><img src="${src}" alt="${w.title}"></div>`;
            }).join("")
          : w.layout === "video-over-image"
          ? /* video on top, photo underneath (data.js: videoOutline: false → no outline on the video;
               photoNatural: true → the photo keeps its own shape instead of a 16:9 frame) */
            `${frameHTML({ video: w.video, title: w.title, vstyle: w.videoStyle },
               [w.videoOutline === false ? "no-outline" : "", w.videoNatural ? "natural-video" : ""].join(" ").trim())}
             <div class="frame stack${w.photoNatural ? " natural" : ""}"><img src="${w.image}" alt="${w.title}"></div>`
          : frameHTML(w, [w.videoOutline === false ? "no-outline" : "", w.videoNatural ? "natural-video" : ""].join(" ").trim())}
        ${/* extra pictures / videos after any layout (data.js `more`): each in a 16:9 frame.
             A path ending in .mp4 / .webm / .mov / .mkv is shown as a silent looping video. */
          (w.more || []).map((src) => /\.(mp4|webm|mov|mkv)$/i.test(src)
            ? `<div class="frame stack"><video src="${src}" class="fill" autoplay muted loop playsinline preload="metadata" aria-label="${w.title}"></video></div>`
            : `<div class="frame stack"><img src="${src}" alt="${w.title}"></div>`).join("")}
        ${w.video && w.sound ? `<button class="sound-btn" type="button" aria-pressed="false" aria-label="Turn sound on">${SPEAKER_MUTED}</button>` : ""}
      </div>
      <div class="reveal detail-info">
        <h1>${(() => {
          // keep the year on the same line as the last word of the title
          // split at spaces, but never at a space inside an HTML tag (e.g. <span style="…">)
          const words = (w.titleHtml || w.title).split(/ (?![^<]*>)/);
          const last = words.pop();
          return `${words.length ? words.join(" ") + " " : ""}<span class="title-end">${last}<sup>${w.year}</sup></span>`;
        })()}</h1>
        ${(w.description || "").split(/\n\s*\n/).filter((para) => para.trim()).map((para) => `<p class="desc">${para}</p>`).join("")}   <!-- blank line in data.js = new paragraph -->
        ${w.credit ? `<p class="desc credit">Song Credit: <a href="${w.credit.url}" target="_blank" rel="noopener">${w.credit.text}</a></p>` : ""}
        ${rows ? `<table class="spec">${rows}</table>` : ""}
      </div>
      </div>
      <nav class="detail-nav">
        ${fromHome
          ? `<a href="index.html#works-scroll" class="back-link">Back</a>
             <div class="detail-nav-pages">
               <a href="${pageFor(prev)}">← Previous</a>
               <a href="${pageFor(next)}">Next →</a>
             </div>`
          : /* opened from the All Work page: "Back" + Previous / Next through All Work */
            `<a href="work.html#${w.category}" class="back-to-work">Back</a>
             <div class="detail-nav-pages">
               <a href="${pageFor(prev)}">← Previous</a>
               <a href="${pageFor(next)}">Next →</a>
             </div>`}
      </nav>`;

    // "Back" goes to All Work at this project's own section (topic), e.g. work.html#graphic.
    // If you opened this project from that same section, it returns to the exact spot you were at.

    // Sound on / off for videos that have sound (set `sound: true` in data.js)
    const soundBtn = detail.querySelector(".sound-btn");
    if (soundBtn) {
      const vid = detail.querySelector(".frame video");
      // place the speaker icon inside the video frame (top right)
      vid.parentElement.appendChild(soundBtn);
      let soundOn = false;
      const setSound = (on) => {
        soundOn = on;
        vid.muted = !on;
        vid.volume = on ? 1 : 0;
        if (on) vid.play().catch(() => {});
        soundBtn.innerHTML = on ? SPEAKER_ON : SPEAKER_MUTED;
        soundBtn.setAttribute("aria-label", on ? "Turn sound off" : "Turn sound on");
        soundBtn.setAttribute("aria-pressed", String(on));
      };
      soundBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        setSound(!soundOn);
      });
      // Always silence the video when leaving the page or switching tabs
      window.addEventListener("pagehide", () => setSound(false));
      document.addEventListener("visibilitychange", () => { if (document.hidden) setSound(false); });
    }

    // The video frame takes the video's own shape (its original ratio)
    // Photos: the frame takes the photo's own shape too (no cropping)
    const mainImg = !detail.querySelector(".frame video") && !detail.querySelector(".media-grid") && !detail.querySelector(".frame.stack")
      ? detail.querySelector(".frame img") : null;
    if (mainImg) {
      // (photos now always sit in a 16:9 frame, filling it — nothing to resize here)
    }

    const mainVid = detail.querySelector(".frame video");
    if (mainVid) {
      const frame = mainVid.parentElement;
      const grid = detail.querySelector(".media-grid");
      // (the video frame is always 16:9; the whole video shows inside it with black around it)

      // Click the video to see it full screen (with play controls and sound)
      frame.classList.add("zoomable");
      frame.setAttribute("role", "button");
      frame.setAttribute("tabindex", "0");
      frame.setAttribute("aria-label", "View video full screen");
      const openViewer = () => {
        const box = document.createElement("div");
        box.className = "video-viewer";
        box.innerHTML = `
          <video src="${mainVid.currentSrc || mainVid.src}" controls autoplay playsinline></video>
          <button class="viewer-close" type="button" aria-label="Close">&times;</button>`;
        const big = box.querySelector("video");
        big.muted = mainVid.muted;
        // a video cropped to 16:9 on the page (data.js videoStyle "object-fit: cover") is shown 16:9 full screen too
        if (/cover/.test(mainVid.getAttribute("style") || "")) big.classList.add("crop-16x9");
        big.addEventListener("loadedmetadata", () => { big.currentTime = mainVid.currentTime; }, { once: true });
        const close = () => {
          big.pause();
          box.classList.remove("open");
          document.removeEventListener("keydown", onKey);
          setTimeout(() => box.remove(), 300);
        };
        const onKey = (e) => { if (e.key === "Escape") close(); };
        box.addEventListener("click", (e) => { if (e.target === box || e.target.closest(".viewer-close")) close(); });
        document.addEventListener("keydown", onKey);
        document.body.appendChild(box);
        requestAnimationFrame(() => box.classList.add("open"));
      };
      frame.addEventListener("click", (e) => { if (!e.target.closest(".sound-btn, .scrub")) openViewer(); });
      frame.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openViewer(); } });
    }

    // "See more" / "See less" under a long detail list
    detail.querySelectorAll(".see-more").forEach((btn) => {
      const more = btn.previousElementSibling, label = btn.textContent;
      btn.addEventListener("click", () => {
        const open = more.hidden;
        more.hidden = !open;
        btn.setAttribute("aria-expanded", String(open));
        btn.textContent = open ? "See less" : label;
      });
    });

    // Gallery layout: flip through the pictures with the arrows, a swipe, or the keyboard ← →
    const gal = detail.querySelector(".frame.gallery");
    if (gal) {
      const pics = w.images, img = gal.querySelector("img"), count = detail.querySelector(".gal-count");
      let i = 0, swiped = false, startX = null;
      const show = (n) => {
        i = (n + pics.length) % pics.length;
        img.src = pics[i];
        img.alt = `${w.title} — picture ${i + 1} of ${pics.length}`;
        count.textContent = `${i + 1} / ${pics.length}`;
        [pics[(i + 1) % pics.length], pics[(i - 1 + pics.length) % pics.length]].forEach((s) => { new Image().src = s; });   // load neighbours early
      };
      detail.querySelector(".gal-prev").addEventListener("click", (e) => { e.stopPropagation(); show(i - 1); });
      detail.querySelector(".gal-next").addEventListener("click", (e) => { e.stopPropagation(); show(i + 1); });
      gal.addEventListener("pointerdown", (e) => { startX = e.clientX; });
      gal.addEventListener("pointerup", (e) => {
        if (startX === null) return;
        const dx = e.clientX - startX; startX = null;
        if (Math.abs(dx) > 40) { swiped = true; show(dx < 0 ? i + 1 : i - 1); }
      });
      // a swipe must not also open the full-screen view
      gal.addEventListener("click", (e) => { if (swiped) { swiped = false; e.stopImmediatePropagation(); } }, true);
      document.addEventListener("keydown", (e) => {
        if (document.querySelector(".img-viewer, .video-viewer, .menu-open")) return;
        if (e.key === "ArrowRight") show(i + 1);
        else if (e.key === "ArrowLeft") show(i - 1);
      });
      show(0);
    }

    // "Back" returns to the home page exactly where the visitor left it
    const back = detail.querySelector(".back-link");
    if (back && history.length > step) {
      back.addEventListener("click", (e) => {
        e.preventDefault();
        history.go(-step);
      });
    }
  }

  initReveal();
  initHeroFade();
  initHeroSwipe();
  initPageFade();
  fitPortraitVideos();
  initHoverVideos();
  initTapLook();
});

/* Touch screens (finger, no mouse): tapping a link that turns italic on hover shows that
   italic look for 1 second first, then goes on as normal (next page, Back, scroll to top, …) */
function initTapLook() {
  if (!window.matchMedia || !window.matchMedia("(hover: none)").matches) return;
  const WAIT = 1000;   // how long the italic look shows (milliseconds)
  const TEXT_LINKS = ".statement a, .menu-overlay a, .detail-nav a, .spec td a, .detail .credit a, .detail .desc a, .to-top, .footer-links a";
  const CARDS = ".card-portrait, .card-landscape";
  const hold = (e, a) => {
    if (a.dataset.tapGo) { delete a.dataset.tapGo; return; }          // second time round: let it through
    if (a.target === "_blank" || /^mailto:/i.test(a.getAttribute("href") || "")) return;   // new tab / email: open right away
    e.preventDefault();
    e.stopImmediatePropagation();
    a.classList.add("tapped");
    setTimeout(() => { a.dataset.tapGo = "1"; a.click(); }, WAIT);
  };
  // text links: caught first, before their own click handlers (e.g. "Back")
  document.addEventListener("click", (e) => {
    if (e.button !== 0) return;
    const a = e.target.closest && e.target.closest(TEXT_LINKS);
    if (a) hold(e, a);
  }, true);
  // cards: caught on their gallery (after its drag check, so dragging never opens a project,
  // and before the page fade-out code)
  // Like hovering with a mouse: the FIRST tap on a card plays its video (the still fades to the video);
  // a SECOND tap on the same card opens the project. Tapping another card or anywhere else stops it.
  const stopPreviews = (except) => document.querySelectorAll(".card-previewing").forEach((c) => {
    if (c === except) return;
    c.classList.remove("card-previewing");
    const v = c.querySelector("video.hover-video.over-still");
    if (v) { v.pause(); v.classList.remove("playing"); }
  });
  document.querySelectorAll("#carousel, #work-groups").forEach((box) =>
    box.addEventListener("click", (e) => {
      if (e.defaultPrevented || e.button !== 0) return;
      const a = e.target.closest && e.target.closest(CARDS);
      if (!a) return;
      const v = a.querySelector("video.hover-video.over-still");   // cards without a still already play by themselves
      if (v && !a.classList.contains("card-previewing") && !a.dataset.tapGo) {
        e.preventDefault();
        e.stopImmediatePropagation();
        stopPreviews(a);
        a.classList.add("card-previewing");
        if (v.dataset.src && !v.src) v.src = v.dataset.src;
        v.play().then(() => v.classList.add("playing")).catch(() => {});
        return;
      }
      hold(e, a);
    })
  );
  document.addEventListener("click", (e) => {
    if (!(e.target.closest && e.target.closest(CARDS))) stopPreviews(null);
  });
  // leaving and coming back with the browser's Back button: no video left playing
  window.addEventListener("pageshow", () => stopPreviews(null));
  // coming back with the browser's Back button: no link stays italic
  window.addEventListener("pageshow", () => document.querySelectorAll(".tapped").forEach((el) => el.classList.remove("tapped")));
}

/* Portrait videos (taller than wide) are shown whole inside the box instead of cropped */
function fitPortraitVideos() {
  document.querySelectorAll(".frame video").forEach((v) => {
    const check = () => v.classList.toggle("is-portrait", v.videoHeight > v.videoWidth);
    if (v.readyState >= 1) check();
    else v.addEventListener("loadedmetadata", check, { once: true });
  });
}

/* Skills & Experience: always open (with no animation) whenever the home page
   is shown — first visit, refresh, or coming back with the browser's Back button. */
window.addEventListener("pageshow", () => {
  const sections = document.querySelectorAll("details[data-auto-open]");
  if (!sections.length) return;
  document.documentElement.classList.add("no-anim");
  sections.forEach((d) => { d.open = true; });
  requestAnimationFrame(() =>
    requestAnimationFrame(() => document.documentElement.classList.remove("no-anim"))
  );
});

/* Page 3 (statement): the cursor is hidden and draws a soft, curved stroke of moving
   grain behind it — like dragging a pen — which trails with a delay and fades away.
   Only on devices with a mouse. */
(function cursorNoise() {
  const canvas = document.querySelector(".cursor-noise");
  // mouse: the trail follows the cursor. Touch screens: it follows the finger (drag, or tap around the screen)
  const mouse = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const touch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
  if (!canvas || (!mouse && !touch)) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const WIDTH = 34;          // thickness of the pen stroke (px)
  const STRENGTH = 0.7;      // how visible the grain is (0–1)
  const LIFE = 0.018;        // how fast the stroke fades (higher = shorter trail)
  const DELAY = 0.12;        // trailing delay: lower = the stroke lags further behind
  const EDGE = 160;          // stroke fades out over this distance near the top / bottom of page 3
  const SPREAD = 2.6;        // how far the soft edge spreads out (1 = hard edge, higher = blurrier)
  // feathered edge: the stroke is drawn in several passes, each wider and fainter
  const PASSES = [1, 0.55, 0.3, 0.16, 0.08].map((a, i, arr) => ({
    width: 1 + (SPREAD - 1) * (i / (arr.length - 1)),
    alpha: a,
  }));

  const section = canvas.parentElement;
  const ctx = canvas.getContext("2d");
  const tile = document.createElement("canvas");
  const tctx = tile.getContext("2d");
  const TILE = 128;
  tile.width = tile.height = TILE;
  const img = tctx.createImageData(TILE, TILE);

  let tx = 0, ty = 0, x = 0, y = 0, active = false, running = false, dpr = 1;
  let touching = false, released = false;   // finger on the screen / finger just lifted
  let points = [];           // trail of the pen: {x, y, life}

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = section.clientWidth * dpr;
    canvas.height = section.clientHeight * dpr;
  }

  function newGrain() {
    const d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      const v = Math.random() * 255;
      d[i] = d[i + 1] = d[i + 2] = v;
      d[i + 3] = Math.random() < 0.55 ? 255 : 0;
    }
    tctx.putImageData(img, 0, 0);
  }

  function frame() {
    // the pen glides towards the (hidden) cursor
    if (active) {
      x += (tx - x) * DELAY;
      y += (ty - y) * DELAY;
      const last = points[points.length - 1];
      if (!last || Math.hypot(x - last.x, y - last.y) > 1.5) points.push({ x, y, life: 1 });
      // finger lifted: keep gliding to where it was, then stop (so a tap draws all the way to that spot)
      if (released && Math.hypot(tx - x, ty - y) < 1) { active = false; released = false; }
    }
    points.forEach((p) => (p.life -= LIFE));
    points = points.filter((p) => p.life > 0);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!points.length && !active) { running = false; return; }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    newGrain();
    ctx.strokeStyle = ctx.createPattern(tile, "repeat");
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // smooth curved stroke through the midpoints, thinning and fading with age.
    // Widest + faintest pass first, so the edge spreads out softly into the dark.
    for (let k = PASSES.length - 1; k >= 0; k--) {
      const pass = PASSES[k];
      for (let i = 1; i < points.length - 1; i++) {
        const a = points[i - 1], b = points[i], c = points[i + 1];
        const life = Math.max(0, b.life);
        ctx.globalAlpha = life * STRENGTH * pass.alpha;
        ctx.lineWidth = WIDTH * pass.width * (0.25 + 0.75 * life);
        ctx.beginPath();
        ctx.moveTo((a.x + b.x) / 2, (a.y + b.y) / 2);
        ctx.quadraticCurveTo(b.x, b.y, (b.x + c.x) / 2, (b.y + c.y) / 2);
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;

    // fade out smoothly towards the top and bottom edges of page 3
    const w = canvas.width / dpr, h = canvas.height / dpr;
    const e = Math.min(0.5, EDGE / h);
    const edge = ctx.createLinearGradient(0, 0, 0, h);
    edge.addColorStop(0, "rgba(0,0,0,0)");
    edge.addColorStop(e, "rgba(0,0,0,1)");
    edge.addColorStop(1 - e, "rgba(0,0,0,1)");
    edge.addColorStop(1, "rgba(0,0,0,0)");
    ctx.globalCompositeOperation = "destination-in";
    ctx.fillStyle = edge;
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = "source-over";

    requestAnimationFrame(frame);
  }

  function start() { if (!running) { running = true; requestAnimationFrame(frame); } }

  section.addEventListener("mousemove", (e) => {
    const r = section.getBoundingClientRect();
    tx = e.clientX - r.left;
    ty = e.clientY - r.top;
    if (!active) { x = tx; y = ty; points = []; }   // start fresh where the cursor enters
    active = true;
    start();
  });
  // leaving page 3 or scrolling away: stop drawing and let the trail fade out smoothly
  section.addEventListener("mouseleave", () => { active = false; });
  window.addEventListener("scroll", () => { if (!touching && !released) active = false; }, { passive: true });

  // Touch screens: the trail follows the finger. Dragging draws along the path; tapping around the
  // screen makes the pen glide from the last spot to the new one. (Passive: scrolling still works.)
  if (touch) {
    const place = (t) => {
      const r = section.getBoundingClientRect();
      tx = t.clientX - r.left;
      ty = t.clientY - r.top;
    };
    section.addEventListener("touchstart", (e) => {
      place(e.touches[0]);
      if (!points.length) {
        // nothing on screen yet: start right here with a small mark, so even the first tap shows
        x = tx; y = ty;
        points = [{ x: tx - 7, y: ty + 2, life: 1 }, { x: tx, y: ty - 3, life: 1 }, { x: tx + 7, y: ty + 2, life: 1 }];
      }
      touching = true; released = false; active = true;
      start();
    }, { passive: true });
    section.addEventListener("touchmove", (e) => { place(e.touches[0]); active = true; start(); }, { passive: true });
    const lift = () => { touching = false; released = true; };
    section.addEventListener("touchend", lift, { passive: true });
    section.addEventListener("touchcancel", lift, { passive: true });
  }

  window.addEventListener("resize", resize);
  resize();
})();


/* Shape of the home page gallery cards (width ÷ height), shared with project pages
   so the "portrait-pair" video frame matches it. Mirrors the card sizes in style.css. */
(function cardRatio() {
  const clamp = (min, v, max) => Math.min(max, Math.max(min, v));
  const update = () => {
    const vw = window.innerWidth, vh = window.innerHeight;
    let r;
    if (vw <= 640) {
      r = 3 / 4;                                   // phones: 3:4 cards
    } else {
      const gutter = clamp(16, vw * 0.04, 48);
      const gap = clamp(8, vw * 0.012, 20);
      const w = Math.max(120, (vw - 2 * gutter - 3 * gap) / 4);
      const h = Math.min(Math.max(267, vw * 0.3733), (vh - 220) * 1.2);
      r = w / h;
    }
    document.documentElement.style.setProperty("--card-ratio", r.toFixed(4));
  };
  window.addEventListener("resize", update);
  update();
})();

/* "Back to the top" link at the end of every page */
(function backToTop() {
  const a = document.createElement("a");
  a.href = "#top";
  a.className = "to-top";
  a.textContent = "Back to the top";
  a.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  // after the page content, before the scripts at the end of the page
  const firstScript = document.body.querySelector(":scope > script");
  document.body.insertBefore(a, firstScript);

  // Home page only: footer with social media links, under "Back to the top"
  if (document.querySelector(".hero")) {
    const links = (SITE.socials || []).filter((s) => s.url);
    const footer = document.createElement("footer");
    footer.className = "site-footer";
    footer.innerHTML = `
      <nav class="footer-links" aria-label="Social media">
        ${links.map((s) => `<a href="${s.url}"${s.url.startsWith("mailto:") ? "" : ' target="_blank" rel="noopener"'}>${s.label}</a>`).join("")}
      </nav>`;
    document.body.insertBefore(footer, firstScript);
  }
})();

/* Click any picture (project pages + About photo) to see it full screen */
(function zoomPictures() {
  function openImage(img) {
    const box = document.createElement("div");
    box.className = "video-viewer image-viewer";
    box.innerHTML = `
      <img src="${img.currentSrc || img.src}" alt="${img.alt || ""}">
      <button class="viewer-close" type="button" aria-label="Close">&times;</button>`;
    const close = () => {
      box.classList.remove("open");
      document.removeEventListener("keydown", onKey);
      setTimeout(() => box.remove(), 300);
    };
    const onKey = (e) => { if (e.key === "Escape") close(); };
    box.addEventListener("click", close);          // tap anywhere to close
    document.addEventListener("keydown", onKey);
    document.body.appendChild(box);
    requestAnimationFrame(() => box.classList.add("open"));
  }
  function setup() {
    document.querySelectorAll(".detail .frame img, .about .portrait img").forEach((img) => {
      const frame = img.closest(".frame");
      if (!frame || frame.dataset.zoom) return;
      frame.dataset.zoom = "1";
      frame.classList.add("zoomable");
      frame.setAttribute("role", "button");
      frame.setAttribute("tabindex", "0");
      frame.setAttribute("aria-label", "View picture full screen");
      frame.addEventListener("click", () => openImage(img));
      frame.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openImage(img); }
      });
    });
  }
  setup();
  window.addEventListener("load", setup);
})();

/* Contact form: checks the fields, then opens the visitor's email app with the
   message already written and addressed to SITE.email (no server needed). */
(function contactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const status = document.getElementById("form-status");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const missing = ["name", "email", "message"].filter((k) => !String(data[k] || "").trim());
    form.querySelectorAll(".field").forEach((f) => f.classList.remove("invalid"));
    missing.forEach((k) => form.elements[k].closest(".field").classList.add("invalid"));
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.email || "").trim());
    if (!emailOk && !missing.includes("email")) form.elements.email.closest(".field").classList.add("invalid");
    if (missing.length || !emailOk) {
      status.textContent = "Please fill in your name, a valid email and a message.";
      return;
    }
    const subject = data.subject.trim() || `Message from ${data.name.trim()}`;
    const body = `${data.message.trim()}\n\n— ${data.name.trim()}\n${data.email.trim()}`;
    window.location.href =
      `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    status.textContent = "Thank you! Your email app should open with the message ready — just press send.";
    form.reset();
  });
})();
