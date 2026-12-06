/* ==========================================================================
   Magic Nails — Interactive Behavior (TS)
   Brookside Shopping Center · 6441 Williamson Rd, Roanoke, VA 24019
   (540) 563-3031
   ========================================================================== */

const SHOP_PHONE_E164 = "+15405633031";

// null indicates Closed (Sunday)
const HOURS: Record<number, [number, number] | null> = {
  0: null, // Sunday: Closed
  1: [10 * 60, 19 * 60], // Monday: 10 AM – 7 PM
  2: [10 * 60, 19 * 60], // Tuesday: 10 AM – 7 PM
  3: [10 * 60, 19 * 60], // Wednesday: 10 AM – 7 PM
  4: [10 * 60, 19 * 60], // Thursday: 10 AM – 7 PM
  5: [10 * 60, 19 * 60], // Friday: 10 AM – 7 PM
  6: [10 * 60, 19 * 60], // Saturday: 10 AM – 7 PM
};

const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

function formatMinutes(totalMins: number): string {
  const h24 = Math.floor(totalMins / 60);
  const m = totalMins % 60;
  const suffix = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return m === 0 ? `${h12}:00 ${suffix}` : `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
}

function getRoanokeClock(): { day: number; mins: number } {
  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).formatToParts(now);

    const map: Record<string, string> = {};
    parts.forEach((p) => {
      map[p.type] = p.value;
    });

    const dayLookup: Record<string, number> = {
      Sun: 0,
      Mon: 1,
      Tue: 2,
      Wed: 3,
      Thu: 4,
      Fri: 5,
      Sat: 6,
    };

    const day = dayLookup[map.weekday] ?? now.getDay();
    const hour = Number(map.hour) % 24;
    const minute = Number(map.minute);
    return { day, mins: hour * 60 + minute };
  } catch {
    const now = new Date();
    return { day: now.getDay(), mins: now.getHours() * 60 + now.getMinutes() };
  }
}

function findNextOpen(fromDay: number): { dayLabel: string; openStr: string } {
  for (let offset = 1; offset <= 7; offset += 1) {
    const candidate = (fromDay + offset) % 7;
    const window = HOURS[candidate];
    if (window) {
      return {
        dayLabel: offset === 1 ? "Tomorrow" : DAY_NAMES[candidate],
        openStr: formatMinutes(window[0]),
      };
    }
  }
  return { dayLabel: "Monday", openStr: "10:00 AM" };
}

export function initSite(): void {
  function updateOpenStatus(): void {
    const { day, mins } = getRoanokeClock();
    const todayWindow = HOURS[day];

    let isOpen = false;
    let label = "";

    if (todayWindow && mins >= todayWindow[0] && mins < todayWindow[1]) {
      isOpen = true;
      label = `Open Now · Closes ${formatMinutes(todayWindow[1])}`;
    } else if (todayWindow && mins < todayWindow[0]) {
      isOpen = false;
      label = `Closed · Opens Today at ${formatMinutes(todayWindow[0])}`;
    } else {
      isOpen = false;
      const next = findNextOpen(day);
      label = `Closed · Opens ${next.dayLabel} at ${next.openStr}`;
    }

    document.querySelectorAll(".js-open-status").forEach((pill) => {
      pill.classList.toggle("is-closed", !isOpen);
      const txt = pill.querySelector(".js-status-text");
      if (txt) txt.textContent = label;
    });

    document.querySelectorAll<HTMLElement>("#hours-list .hours-row").forEach((row) => {
      row.classList.toggle("is-today", Number(row.dataset.day) === day);
    });
  }

  // Sticky Header Elevation
  const header = document.getElementById("site-header");
  const onScroll = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile Drawer
  const drawer = document.getElementById("mobile-drawer");
  const navToggle = document.getElementById("nav-toggle");

  function setDrawerOpen(open: boolean): void {
    if (!drawer || !navToggle) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    navToggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("no-scroll", open);
  }

  navToggle?.addEventListener("click", () => {
    setDrawerOpen(!drawer?.classList.contains("is-open"));
  });

  document.querySelectorAll("[data-close-drawer]").forEach((el) => {
    el.addEventListener("click", () => setDrawerOpen(false));
  });

  // Service Menu Filter Tabs
  const serviceTabs = document.querySelectorAll<HTMLButtonElement>("[data-service-filter]");
  const serviceCards = document.querySelectorAll<HTMLElement>("#services-grid .service-card");

  serviceTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.serviceFilter ?? "all";
      serviceTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      serviceCards.forEach((card) => {
        const cats = (card.dataset.category || "").split(" ");
        const show = filter === "all" || cats.includes(filter);
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  // Gallery Filter & Keyboard Lightbox
  const galleryFilters = document.querySelectorAll<HTMLButtonElement>("[data-gallery-filter]");
  const galleryItems = Array.from(
    document.querySelectorAll<HTMLButtonElement>("#gallery-grid .gallery-item")
  );

  galleryFilters.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.galleryFilter ?? "all";
      galleryFilters.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      galleryItems.forEach((item) => {
        const show = filter === "all" || item.dataset.cat === filter;
        item.classList.toggle("is-hidden", !show);
      });
    });
  });

  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img") as HTMLImageElement | null;
  const lbCaption = document.getElementById("lightbox-caption");
  const lbCounter = document.getElementById("lightbox-counter");
  const lbPrev = document.getElementById("lightbox-prev");
  const lbNext = document.getElementById("lightbox-next");
  let activeGalleryIndex = 0;

  function visibleGalleryItems(): HTMLButtonElement[] {
    return galleryItems.filter((item) => !item.classList.contains("is-hidden"));
  }

  function renderLightbox(index: number): void {
    const items = visibleGalleryItems();
    if (!items.length || !lbImg || !lbCaption) return;
    activeGalleryIndex = (index + items.length) % items.length;
    const item = items[activeGalleryIndex];
    lbImg.src = item.dataset.full || "";
    lbImg.alt = item.querySelector("img")?.alt || "";
    lbCaption.textContent = item.dataset.caption || "";
    if (lbCounter) {
      lbCounter.textContent = `${activeGalleryIndex + 1} / ${items.length}`;
    }
  }

  function openLightbox(item: HTMLButtonElement): void {
    const items = visibleGalleryItems();
    const idx = items.indexOf(item);
    renderLightbox(idx >= 0 ? idx : 0);
    lightbox?.classList.add("is-open");
    lightbox?.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  function closeLightbox(): void {
    lightbox?.classList.remove("is-open");
    lightbox?.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => openLightbox(item));
  });

  lbPrev?.addEventListener("click", () => renderLightbox(activeGalleryIndex - 1));
  lbNext?.addEventListener("click", () => renderLightbox(activeGalleryIndex + 1));
  document.querySelectorAll("[data-close-lightbox]").forEach((el) => {
    el.addEventListener("click", closeLightbox);
  });

  // Appointment Request Modal (SMS / Call)
  const modal = document.getElementById("booking-modal");
  const bookingForm = document.getElementById("booking-form") as HTMLFormElement | null;
  const formView = document.getElementById("booking-form-view");
  const confirmView = document.getElementById("booking-confirm-view");
  const confirmSummary = document.getElementById("confirm-summary");
  const smsLaunchBtn = document.getElementById("sms-launch-btn") as HTMLAnchorElement | null;
  const resetBtn = document.getElementById("booking-reset-btn");
  const errEl = document.getElementById("booking-error");
  const serviceSelect = document.getElementById("bk-service") as HTMLSelectElement | null;
  const techSelect = document.getElementById("bk-tech") as HTMLSelectElement | null;

  function openBookingModal(preselectedService?: string, preselectedTech?: string): void {
    if (!modal) return;
    if (preselectedService && serviceSelect) {
      const hasOpt = Array.from(serviceSelect.options).some(
        (opt) => opt.value === preselectedService
      );
      if (hasOpt) serviceSelect.value = preselectedService;
    }
    if (preselectedTech && techSelect) {
      const hasTech = Array.from(techSelect.options).some(
        (opt) => opt.value === preselectedTech
      );
      if (hasTech) techSelect.value = preselectedTech;
    }
    if (formView && confirmView) {
      formView.hidden = false;
      confirmView.hidden = true;
    }
    if (errEl) errEl.textContent = "";
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  function closeBookingModal(): void {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  document.querySelectorAll<HTMLElement>(".js-open-booking").forEach((btn) => {
    btn.addEventListener("click", () => {
      setDrawerOpen(false);
      openBookingModal(btn.dataset.service, btn.dataset.tech);
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeBookingModal);
  });

  resetBtn?.addEventListener("click", () => {
    if (formView && confirmView) {
      formView.hidden = false;
      confirmView.hidden = true;
    }
  });

  bookingForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(bookingForm);
    const service = String(data.get("service") || "");
    const tech = String(data.get("tech") || "");
    const day = String(data.get("day") || "");
    const time = String(data.get("time") || "");
    const name = String(data.get("name") || "").trim();
    const notes = String(data.get("notes") || "").trim();

    if (!name) {
      if (errEl) errEl.textContent = "Please enter your name so our salon team knows who to expect.";
      document.getElementById("bk-name")?.focus();
      return;
    }

    if (errEl) errEl.textContent = "";

    const noteSuffix = notes ? ` Note: ${notes}` : "";
    const smsBody = `Hi Magic Nails! This is ${name}. I'd like to request an appointment for ${service} (${tech}) on ${day}, ${time}.${noteSuffix}`;

    if (smsLaunchBtn) {
      smsLaunchBtn.href = `sms:${SHOP_PHONE_E164}?body=${encodeURIComponent(smsBody)}`;
    }

    if (confirmSummary) {
      confirmSummary.innerHTML = "";
      const rows: [string, string][] = [
        ["Guest", name],
        ["Service", service],
        ["Technician", tech],
        ["Preferred Time", `${day} · ${time}`],
      ];
      if (notes) rows.push(["Notes", notes]);

      rows.forEach(([label, val]) => {
        const div = document.createElement("div");
        const strong = document.createElement("strong");
        strong.textContent = `${label}: `;
        div.appendChild(strong);
        div.appendChild(document.createTextNode(val));
        confirmSummary.appendChild(div);
      });
    }

    if (formView && confirmView) {
      formView.hidden = true;
      confirmView.hidden = false;
    }
  });

  // Keyboard Navigation
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightbox?.classList.contains("is-open")) closeLightbox();
      else if (modal?.classList.contains("is-open")) closeBookingModal();
      else if (drawer?.classList.contains("is-open")) setDrawerOpen(false);
    } else if (lightbox?.classList.contains("is-open")) {
      if (e.key === "ArrowLeft") renderLightbox(activeGalleryIndex - 1);
      if (e.key === "ArrowRight") renderLightbox(activeGalleryIndex + 1);
    }
  });

  // Scroll Reveal
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Dynamic Year & Live Status
  const yearEl = document.getElementById("copyright-year");
  if (yearEl) {
    yearEl.textContent = String(Math.max(2026, new Date().getFullYear()));
  }

  updateOpenStatus();
  window.setInterval(updateOpenStatus, 60000);
}
