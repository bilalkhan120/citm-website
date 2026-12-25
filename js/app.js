document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initNavbarSearch();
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

function createCourseCard(course, index) {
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

  return `
    <article class="card-hover bg-white border border-stone-200 rounded-2xl p-6 flex flex-col justify-between">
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
  const featured = SITE_DATA.courses.slice(0, 6);
  container.innerHTML = featured.map((c, i) => createCourseCard(c, i)).join("");
}

function renderTestimonials() {
  const container = document.getElementById("testimonials-grid");
  if (!container) return;
  container.innerHTML = SITE_DATA.testimonials.map((t) => `
    <div class="bg-white border border-stone-200 rounded-2xl p-6 flex flex-col justify-between">
      <p class="text-sm text-[#525b55] leading-relaxed mb-5">"${t.quote}"</p>
      <div>
        <div class="font-heading font-bold text-[#1f2421] text-sm">${t.name}</div>
        <div class="text-xs text-[#4a5d23] font-medium">${t.role}</div>
      </div>
    </div>
  `).join("");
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

    grid.innerHTML = filtered.map((c, i) => createCourseCard(c, i)).join("");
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
  const courseSelect = document.getElementById("enquiry-course");
  if (!form) return;

  if (courseSelect) {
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
    const campusId = document.getElementById("enquiry-campus").value;
    const course = document.getElementById("enquiry-course").value;
    const message = document.getElementById("enquiry-message").value.trim();

    const campusObj = SITE_DATA.campuses.find((c) => c.id === campusId) || SITE_DATA.campuses[0];
    const text = [
      `Hello CITM (${campusObj.city}),`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Course: ${course}`,
      message ? `Message: ${message}` : ""
    ].filter(Boolean).join("\n");

    window.open(`https://wa.me/${campusObj.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  });
}