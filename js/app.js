document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initNavbarSearch();
  initCountUpAnimations();
  initScrollReveal();
  renderFeaturedCourses();
  renderTestimonials();
  renderFullCourses();
  renderPlacements();
  renderCampuses();
  initEnquiryForm();
});

function initMobileMenu() {
  const btn = document.getElementById("mobile-menu-btn");
  const menu = document.getElementById("mobile-menu");
  if (!btn || !menu) return;
  btn.addEventListener("click", () => {
    menu.classList.toggle("hidden");
  });
}

function initNavbarSearch() {
  const searchForm = document.getElementById("nav-search-form");
  const searchInput = document.getElementById("nav-search-input");
  if (!searchForm || !searchInput) return;

  searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = searchInput.value.trim();
    if (q) {
      window.location.href = `courses.html?q=${encodeURIComponent(q)}`;
    } else {
      window.location.href = "courses.html";
    }
  });
}

function initCountUpAnimations() {
  const counters = document.querySelectorAll(".count-up");
  if (!counters.length) return;

  const animateCounter = (el) => {
    const target = parseInt(el.getAttribute("data-target"), 10) || 0;
    const suffix = el.getAttribute("data-suffix") || "";
    const duration = 1200;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);
      el.textContent = `${current}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = `${target}${suffix}`;
      }
    }
    requestAnimationFrame(step);
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    counters.forEach((c) => observer.observe(c));
  } else {
    counters.forEach(animateCounter);
  }
}

function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    items.forEach((el) => observer.observe(el));
  } else {
    items.forEach((el) => el.classList.add("is-visible"));
  }
}

function bindCarouselButtons(trackId, prevId, nextId) {
  const track = document.getElementById(trackId);
  const prevBtn = document.getElementById(prevId);
  const nextBtn = document.getElementById(nextId);
  if (!track) return;

  const getScrollAmount = () => {
    const card = track.querySelector(".carousel-slide");
    return card ? card.offsetWidth + 20 : 320;
  };

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      track.scrollBy({ left: -getScrollAmount(), behavior: "smooth" });
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      track.scrollBy({ left: getScrollAmount(), behavior: "smooth" });
    });
  }
}

function createCourseCard(course, index, isCarousel = false) {
  const badgeColors = {
    Technology: "bg-[#4a5d23]/10 text-[#2c3618]",
    Design: "bg-[#c89b3c]/15 text-[#7a5b14]",
    Safety: "bg-red-50 text-red-800",
    Education: "bg-blue-50 text-blue-800",
    Aviation: "bg-sky-50 text-sky-800",
    Hospitality: "bg-emerald-50 text-emerald-800",
    Degree: "bg-purple-50 text-purple-800"
  };
  const badgeClass = badgeColors[course.category] || "bg-stone-100 text-stone-700";
  const number = String(index + 1).padStart(2, "0");
  const waText = encodeURIComponent(`Hi CITM, I would like to enquire about the "${course.title}" course.`);
  const slideClasses = isCarousel ? "carousel-slide w-[85vw] sm:w-[320px] lg:w-[340px]" : "";

  return `
    <article class="${slideClasses} card-hover bg-white border border-stone-200 rounded-2xl p-6 flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between gap-2 mb-4">
          <span class="text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full ${badgeClass}">
            ${course.category}
          </span>
          <span class="text-xs font-medium text-stone-400">${number}</span>
        </div>
        <h3 class="font-heading text-lg font-bold text-[#1f2421] leading-snug mb-2">
          ${course.title}
        </h3>
        <p class="text-sm text-[#525b55] leading-relaxed mb-5">
          ${course.summary}
        </p>
      </div>
      <div class="pt-4 border-t border-stone-100 flex items-center justify-between">
        <a href="https://wa.me/${SITE_DATA.brand.whatsappNumber}?text=${waText}" target="_blank" rel="noopener"
           class="text-sm font-semibold text-[#4a5d23] hover:text-[#2c3618] inline-flex items-center gap-1.5">
          Enquire on WhatsApp &rarr;
        </a>
      </div>
    </article>
  `;
}

function renderFeaturedCourses() {
  const container = document.getElementById("featured-courses");
  if (!container) return;
  container.innerHTML = SITE_DATA.courses.map((c, i) => createCourseCard(c, i, true)).join("");
  bindCarouselButtons("featured-courses", "courses-prev", "courses-next");
}

function renderTestimonials() {
  const container = document.getElementById("testimonials-grid");
  if (!container) return;

  const starsHtml = `
    <div class="flex items-center gap-0.5 text-[#f4b400]" aria-label="5 out of 5 stars">
      ${Array(5).fill(`<svg class="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.175 0l-3.37 2.448c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.05 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z"/></svg>`).join("")}
    </div>
  `;

  container.innerHTML = SITE_DATA.testimonials.map((t) => `
    <article class="carousel-slide w-[85vw] sm:w-[310px] lg:w-[330px] bg-white border border-stone-200 rounded-2xl p-6 flex flex-col justify-between shadow-sm">
      <div>
        <div class="flex items-center justify-between mb-4">
          ${starsHtml}
          <span class="text-[11px] font-semibold uppercase tracking-wide text-stone-400">Student Review</span>
        </div>
        <p class="text-sm text-[#525b55] leading-relaxed mb-5">"${t.quote}"</p>
      </div>
      <div class="flex items-center gap-3 pt-4 border-t border-stone-100">
        <div class="w-9 h-9 rounded-full bg-[#4a5d23]/15 text-[#2c3618] font-heading font-bold text-sm flex items-center justify-center">
          ${t.name.charAt(0)}
        </div>
        <div>
          <div class="font-heading font-bold text-[#1f2421] text-sm">${t.name}</div>
          <div class="text-xs text-[#4a5d23] font-medium">${t.role}</div>
        </div>
      </div>
    </article>
  `).join("");

  bindCarouselButtons("testimonials-grid", "reviews-prev", "reviews-next");
}

function renderFullCourses() {
  const grid = document.getElementById("all-courses-grid");
  const filterBar = document.getElementById("category-filters");
  const searchInput = document.getElementById("course-search-input");
  const countEl = document.getElementById("course-count");
  if (!grid || !filterBar) return;

  const categories = ["All", ...new Set(SITE_DATA.courses.map((c) => c.category))];
  let activeCategory = "All";

  const params = new URLSearchParams(window.location.search);
  const initialQuery = params.get("q") || "";
  if (searchInput && initialQuery) {
    searchInput.value = initialQuery;
  }

  function updateGrid() {
    const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
    const filtered = SITE_DATA.courses.filter((c) => {
      const matchesCat = activeCategory === "All" || c.category === activeCategory;
      const matchesQuery =
        !query ||
        c.title.toLowerCase().includes(query) ||
        c.summary.toLowerCase().includes(query) ||
        c.category.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });

    if (countEl) {
      countEl.textContent = `Showing ${filtered.length} of ${SITE_DATA.courses.length} courses`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="col-span-full text-center py-12 bg-white border border-stone-200 rounded-2xl">
          <p class="text-[#525b55] mb-3">No courses matched your search.</p>
          <button id="reset-filters-btn" class="text-sm font-semibold text-[#4a5d23] underline">
            Show all courses
          </button>
        </div>
      `;
      const resetBtn = document.getElementById("reset-filters-btn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          activeCategory = "All";
          if (searchInput) searchInput.value = "";
          renderFilters();
          updateGrid();
        });
      }
      return;
    }

    grid.innerHTML = filtered.map((c, i) => createCourseCard(c, i, false)).join("");
  }

  function renderFilters() {
    filterBar.innerHTML = categories.map((cat) => {
      const isActive = cat === activeCategory;
      const classes = isActive
        ? "bg-[#4a5d23] text-white border-[#4a5d23]"
        : "bg-white text-[#1f2421] border-stone-200 hover:border-[#4a5d23]";
      return `
        <button data-category="${cat}"
                class="filter-btn px-4 py-2 rounded-full text-sm font-medium border transition ${classes}">
          ${cat}
        </button>
      `;
    }).join("");

    filterBar.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-category");
        renderFilters();
        updateGrid();
      });
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", updateGrid);
  }

  renderFilters();
  updateGrid();
}

function renderPlacements() {
  const container = document.getElementById("placements-grid");
  if (!container) return;

  if (!SITE_DATA.placements || SITE_DATA.placements.length === 0) {
    container.innerHTML = `
      <div class="col-span-full bg-white border border-dashed border-stone-300 rounded-2xl p-10 text-center">
        <h3 class="font-heading text-lg font-bold text-[#2c3618]">Placement Partners Updating Soon</h3>
        <p class="text-sm text-[#525b55] mt-2 max-w-md mx-auto">
          Verified recruiter logos and placement stories will be published here shortly.
        </p>
      </div>
    `;
    return;
  }

  container.innerHTML = SITE_DATA.placements.map((p) => `
    <div class="card-hover bg-white border border-stone-200 rounded-2xl p-6 text-center">
      <div class="w-12 h-12 mx-auto mb-3 rounded-xl bg-[#4a5d23]/10 text-[#4a5d23] flex items-center justify-center font-heading font-bold text-lg">
        ${p.name.charAt(0)}
      </div>
      <h3 class="font-heading font-bold text-[#1f2421] text-base">${p.name}</h3>
      <p class="text-xs text-[#525b55] mt-1">${p.sector}</p>
    </div>
  `).join("");
}

function renderCampuses() {
  const container = document.getElementById("campuses-grid");
  if (!container) return;
  container.innerHTML = SITE_DATA.campuses.map((campus) => `
    <div class="card-hover bg-white border border-stone-200 rounded-2xl p-6">
      <span class="text-xs font-semibold uppercase tracking-wider text-[#4a5d23]">${campus.city} Campus</span>
      <p class="text-sm text-[#1f2421] font-medium mt-2 mb-4">${campus.address}</p>
      <div class="space-y-1 text-sm text-[#525b55] mb-5">
        ${campus.phones.map((num) => `<div><a href="tel:${num.replace(/\s+/g, '')}" class="hover:text-[#4a5d23]">${num}</a></div>`).join("")}
      </div>
      <a href="https://wa.me/${campus.whatsapp}" target="_blank" rel="noopener"
         class="inline-flex items-center justify-center w-full py-2.5 rounded-xl bg-[#4a5d23] hover:bg-[#2c3618] text-white text-sm font-semibold transition">
        Chat on WhatsApp
      </a>
    </div>
  `).join("");
}

function initEnquiryForm() {
  const form = document.getElementById("enquiry-form");
  const campusSelect = document.getElementById("enquiry-campus");
  const courseSelect = document.getElementById("enquiry-course");
  if (!form) return;

  // Populate campus dropdown with exact WhatsApp numbers so users know who they're messaging
  if (campusSelect) {
    campusSelect.innerHTML = SITE_DATA.campuses.map((c) => {
      const displayNum = c.phones && c.phones[0] ? c.phones[0] : `+${c.whatsapp}`;
      return `<option value="${c.id}">${c.city} — WhatsApp: ${displayNum}</option>`;
    }).join("");
  }

  if (courseSelect) {
    courseSelect.innerHTML = "";
    SITE_DATA.courses.forEach((c) => {
      const opt = document.createElement("option");
      opt.value = c.title;
      opt.textContent = c.title;
      courseSelect.appendChild(opt);
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("enquiry-name").value.trim();
    const phone = document.getElementById("enquiry-phone").value.trim();
    const campusId = campusSelect ? campusSelect.value : SITE_DATA.campuses[0].id;
    const course = courseSelect ? courseSelect.value : "";
    const message = document.getElementById("enquiry-message").value.trim();

    const campusObj = SITE_DATA.campuses.find((c) => c.id === campusId) || SITE_DATA.campuses[0];
    const text = [
      `Hello CITM (${campusObj.city}),`,
      `Name: ${name}`,
      `My Phone / WhatsApp: ${phone}`,
      `Course Interested In: ${course}`,
      message ? `Message: ${message}` : ""
    ].filter(Boolean).join("\n");

    window.open(`https://wa.me/${campusObj.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  });
}