/**
 * Vantage Academy - Shared Interaction Script
 * Plain JS for client-side behaviors
 */

document.addEventListener("DOMContentLoaded", async () => {
  await loadFooter();
  initStickyHeader();
  initMobileMenu();
  initAccordions();
  initTestimonialSlider();
  initNewsletter();
  initBackToTop();
  initGlobalControls();
  initCustomSelects();
});

/**
 * Sticky Navigation Header on Scroll
 */
function initStickyHeader() {
  const header = document.querySelector(".header");
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  };

  window.addEventListener("scroll", handleScroll);
  // Trigger once initially in case of reload
  handleScroll();
}

/**
 * Mobile Navigation Menu & ARIA state
 */
function initMobileMenu() {
  const menuBtn = document.querySelector(".menu-btn");
  const nav = document.querySelector(".nav");
  if (!menuBtn || !nav) return;

  menuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = nav.classList.contains("open");
    nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", !isOpen);
  });

  // Close when clicking outside
  document.addEventListener("click", (e) => {
    if (
      nav.classList.contains("open") &&
      !nav.contains(e.target) &&
      !menuBtn.contains(e.target)
    ) {
      nav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });

  // Close menu on ESC key press
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) {
      nav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });
}

/**
 * Accordion Handler for FAQs and Curriculum
 */
function initAccordions() {
  const accordions = document.querySelectorAll(".accordion-item");
  if (accordions.length === 0) return;

  accordions.forEach((item) => {
    const header = item.querySelector(".accordion-header");
    const content = item.querySelector(".accordion-content");

    if (!header || !content) return;

    header.addEventListener("click", () => {
      const parent = item.parentElement;
      const isActive = item.classList.contains("active");

      // Optional: Close other accordions in the same group (except curriculum where you might want multiple open)
      if (parent && parent.classList.contains("accordion-single")) {
        const siblingItems = parent.querySelectorAll(".accordion-item");
        siblingItems.forEach((sib) => {
          if (sib !== item) {
            sib.classList.remove("active");
            sib
              .querySelector(".accordion-header")
              .setAttribute("aria-expanded", "false");
            sib.querySelector(".accordion-content").style.maxHeight = null;
          }
        });
      }

      if (isActive) {
        item.classList.remove("active");
        header.setAttribute("aria-expanded", "false");
        content.style.maxHeight = null;
      } else {
        item.classList.add("active");
        header.setAttribute("aria-expanded", "true");
        content.style.maxHeight = content.scrollHeight + "px";
      }
    });
  });
}

/**
 * Testimonial Slider / Carousel (Responsive)
 */
function initTestimonialSlider() {
  const slider = document.querySelector(".testimonial-slider");
  if (!slider) return;

  const track = slider.querySelector(".testimonial-track");
  const prevBtn = document.querySelector(".testimonial-prev");
  const nextBtn = document.querySelector(".testimonial-next");
  if (!track || !prevBtn || !nextBtn) return;

  let cards = track.querySelectorAll(".testimonial-card");
  let currentIndex = 0;

  const getCardsPerView = () => {
    return window.innerWidth <= 768 ? 1 : 2;
  };

  const updateSlider = () => {
    const cardsPerView = getCardsPerView();
    const maxIndex = cards.length - cardsPerView;

    // Boundary check
    if (currentIndex < 0) currentIndex = 0;
    if (currentIndex > maxIndex) currentIndex = maxIndex;

    const cardWidth = cards[0].offsetWidth;
    const gap = 32; // Matches gap: 2rem in style.css

    // Calculate the percentage offset
    const offset = currentIndex * (cardWidth + gap);
    track.style.transform = `translateX(-${offset}px)`;

    // Disable buttons at boundaries
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex >= maxIndex;
    prevBtn.setAttribute("aria-disabled", currentIndex === 0);
    nextBtn.setAttribute("aria-disabled", currentIndex >= maxIndex);
  };

  prevBtn.addEventListener("click", () => {
    currentIndex--;
    updateSlider();
  });

  nextBtn.addEventListener("click", () => {
    currentIndex++;
    updateSlider();
  });

  // Re-adjust slider layout on window resize
  let resizeTimeout;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      updateSlider();
    }, 100);
  });

  // Initialize
  updateSlider();
}

/**
 * Newsletter Form Mock Submission
 */
function initNewsletter() {
  const forms = document.querySelectorAll(".newsletter-form");
  forms.forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const button = form.querySelector("button");

      if (!input || !button) return;

      const email = input.value.trim();
      if (!email) return;

      // Disable state during "processing"
      button.disabled = true;
      const originalText = button.innerHTML;
      button.innerHTML = `
        <svg class="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation: spin 1s linear infinite;">
          <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"></path>
        </svg>
        <span>Joining...</span>
      `;

      // Mock delay
      setTimeout(() => {
        // Show success
        input.value = "";
        button.innerHTML = "<span>Subscribed!</span>";
        button.style.backgroundColor = "#0d9488"; // Success teal

        // Reset after 3 seconds
        setTimeout(() => {
          button.disabled = false;
          button.innerHTML = originalText;
          button.style.backgroundColor = "";
        }, 3000);
      }, 1200);
    });
  });
}

// Simple Spinner keyframe animation injector if not already defined
const style = document.createElement("style");
style.textContent = `
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  .animate-spin {
    display: inline-block;
  }
`;
document.head.appendChild(style);

/* --- THEME & LANGUAGE CONTROLS --- */

let currentTranslations = {};

// Immediate IIFE check to prevent dark mode page-load flashing
(function () {
  const savedTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = savedTheme || (prefersDark ? "dark" : "light");
  document.documentElement.setAttribute("data-theme", theme);
})();

function initGlobalControls() {
  // 1. Inject Controls Markup into the header
  const headerContainer = document.querySelector(".header-container");
  const headerActions = document.querySelector(".header-actions");

  if (headerContainer && headerActions) {
    const controls = document.createElement("div");
    controls.className = "header-controls";
    controls.innerHTML = `
      <select id="lang-selector" class="form-select lang-select" aria-label="Chọn ngôn ngữ / Select Language">
        <option value="vi">Tiếng Việt</option>
        <option value="en">English</option>
        <option value="ja">日本語</option>
      </select>
      <button id="theme-toggle" class="theme-toggle-btn" aria-label="Chuyển chế độ tối/sáng" aria-pressed="false">
        <!-- Moon Icon -->
        <svg class="moon-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        </svg>
        <!-- Sun Icon -->
        <svg class="sun-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="5"></circle>
          <line x1="12" y1="1" x2="12" y2="3"></line>
          <line x1="12" y1="21" x2="12" y2="23"></line>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
          <line x1="1" y1="12" x2="3" y2="12"></line>
          <line x1="21" y1="12" x2="23" y2="12"></line>
          <line x1="4.22" y1="19.07" x2="5.64" y2="17.64"></line>
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
        </svg>
      </button>
    `;
    headerContainer.insertBefore(controls, headerActions);
  }

  // 2. Initialize Theme Toggle
  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    const currentTheme =
      document.documentElement.getAttribute("data-theme") || "light";
    themeToggle.setAttribute("aria-pressed", currentTheme === "dark");

    themeToggle.addEventListener("click", () => {
      const html = document.documentElement;
      const isDark = html.getAttribute("data-theme") === "dark";
      const newTheme = isDark ? "light" : "dark";

      html.classList.add("theme-transitioning");
      html.setAttribute("data-theme", newTheme);
      themeToggle.setAttribute("aria-pressed", !isDark);
      localStorage.setItem("theme", newTheme);

      setTimeout(() => {
        html.classList.remove("theme-transitioning");
      }, 250);
    });
  }

  // 3. Initialize Language Switcher
  const langSelector = document.getElementById("lang-selector");
  if (langSelector) {
    const savedLang = localStorage.getItem("lang");
    let browserLang = (
      navigator.language ||
      navigator.userLanguage ||
      "vi"
    ).substring(0, 2);
    if (browserLang !== "vi" && browserLang !== "en" && browserLang !== "ja") {
      browserLang = "vi";
    }
    const defaultLang = savedLang || browserLang;

    loadLanguage(defaultLang);

    langSelector.addEventListener("change", (e) => {
      loadLanguage(e.target.value);
    });
  }
}

async function loadLanguage(lang) {
  localStorage.setItem("lang", lang);
  document.documentElement.lang = lang;

  const selector = document.getElementById("lang-selector");
  if (selector) selector.value = lang;

  const isSubDir = window.location.pathname.includes("/blog/");
  const prefix = isSubDir ? "../" : "";
  const url = `${prefix}locales/${lang}.json`;

  try {
    const response = await fetch(url);
    if (!response.ok)
      throw new Error(`Could not load translations from ${url}`);
    currentTranslations = await response.json();
    applyTranslations();
  } catch (error) {
    console.error("Localization loading error:", error);
  }
}

function applyTranslations() {
  // Translate main textContent / value / placeholder depending on element
  const elements = document.querySelectorAll("[data-i18n]");
  elements.forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const value = currentTranslations[key];
    if (value) {
      if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
        el.setAttribute("placeholder", value);
      } else if (el.hasAttribute("data-i18n-html")) {
        el.innerHTML = value;
      } else {
        // Find text node inside and update to avoid deleting icon spans
        let textNode = Array.from(el.childNodes).find(
          (node) => node.nodeType === Node.TEXT_NODE,
        );
        if (textNode) {
          textNode.nodeValue = value;
        } else {
          el.textContent = value;
        }
      }
    }
  });

  // Translate placeholders
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    const value = currentTranslations[key];
    if (value) el.setAttribute("placeholder", value);
  });

  // Translate alt tags
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const key = el.getAttribute("data-i18n-alt");
    const value = currentTranslations[key];
    if (value) el.setAttribute("alt", value);
  });

  // Translate aria-labels
  document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria-label");
    const value = currentTranslations[key];
    if (value) el.setAttribute("aria-label", value);
  });

  // Translate titles
  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    const key = el.getAttribute("data-i18n-title");
    const value = currentTranslations[key];
    if (value) el.setAttribute("title", value);
  });

  // Dynamic document.title translation
  const path = window.location.pathname;
  let titleKey = "logo_text";
  if (path.includes("about.html")) titleKey = "about_meta_title";
  else if (path.includes("contact.html")) titleKey = "contact_meta_title";
  else if (path.includes("checkout.html")) titleKey = "checkout_meta_title";
  else if (path.includes("courses.html")) titleKey = "courses_meta_title";
  else if (path.includes("course-detail.html"))
    titleKey = "course_detail_meta_title";
  else if (path.includes("blog.html")) titleKey = "blog_meta_title";
  else if (path.includes("blog-post.html")) titleKey = "blog_post_meta_title";
  else titleKey = "index_meta_title";

  if (currentTranslations[titleKey]) {
    document.title = currentTranslations[titleKey];
  }

  // Dispatch localeChanged event to sync custom dropdowns
  document.dispatchEvent(new Event("localeChanged"));
}

// Make globally accessible for dynamically-loaded content
window.applyTranslations = applyTranslations;

/**
 * Dynamically loads and injects the global footer component, correcting paths for sub-directories
 */
async function loadFooter() {
  const placeholder = document.getElementById("global-footer");
  if (!placeholder) return;

  const isSubDir = window.location.pathname.includes("/blog/");
  const prefix = isSubDir ? "../" : "";
  const url = `${prefix}components/footer.html`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Could not load footer from ${url}`);
    let html = await response.text();

    // Adjust relative links inside the footer for sub-directories
    if (isSubDir) {
      const tempDiv = document.createElement("div");
      tempDiv.innerHTML = html;
      const anchors = tempDiv.querySelectorAll("a");
      anchors.forEach((a) => {
        const href = a.getAttribute("href");
        if (
          href &&
          !href.startsWith("http") &&
          !href.startsWith("#") &&
          !href.startsWith("mailto:") &&
          !href.startsWith("tel:")
        ) {
          a.setAttribute("href", prefix + href);
        }
      });
      html = tempDiv.innerHTML;
    }

    placeholder.innerHTML = html;
  } catch (error) {
    console.error("Error loading footer:", error);
  }
}

/**
 * Upgrade native <select class="form-select"> elements to custom interactive searchable dropdowns
 */
function initCustomSelects() {
  const originalSelects = document.querySelectorAll(".form-select");

  originalSelects.forEach((select) => {
    // Avoid double initialization
    if (
      select.nextElementSibling &&
      select.nextElementSibling.classList.contains("custom-select-wrapper")
    ) {
      return;
    }

    // Hide original select
    select.style.display = "none";

    // Create wrapper
    const wrapper = document.createElement("div");
    wrapper.className = "custom-select-wrapper";

    // Create trigger
    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "custom-select-trigger";
    trigger.setAttribute("aria-haspopup", "listbox");
    trigger.setAttribute("aria-expanded", "false");

    // Get selected option
    const activeOption =
      select.options[select.selectedIndex] || select.options[0];

    // Check if it's the language switcher
    const isLangSelect = select.classList.contains("lang-select");

    if (isLangSelect) {
      wrapper.classList.add("lang-select-wrapper");
      trigger.innerHTML = `
        <svg class="lang-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 16px; height: 16px; margin-right: 0.5rem; color: var(--text-muted); flex-shrink: 0; display: inline-block; vertical-align: middle;">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="2" y1="12" x2="22" y2="12"></line>
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
        </svg>
        <span class="trigger-text" style="flex-grow: 1; text-align: left;">${activeOption ? activeOption.textContent : ""}</span>
      `;
    } else {
      trigger.innerHTML = `<span class="trigger-text" style="flex-grow: 1; text-align: left;">${activeOption ? activeOption.textContent : ""}</span>`;
    }

    // Create dropdown
    const dropdown = document.createElement("div");
    dropdown.className = "custom-select-dropdown";

    // Search option (enabled if search attribute is present OR options > 4)
    const enableSearch =
      select.getAttribute("data-search") === "true" ||
      select.options.length > 4;
    let searchInput = null;

    if (enableSearch) {
      const searchWrapper = document.createElement("div");
      searchWrapper.className = "custom-select-search-wrapper";

      searchInput = document.createElement("input");
      searchInput.type = "text";
      searchInput.className = "custom-select-search";
      searchInput.placeholder = "Tìm kiếm / Search...";
      searchInput.setAttribute(
        "data-i18n-placeholder",
        "blog_placeholder_search",
      );
      searchInput.setAttribute("aria-label", "Search options");

      searchWrapper.appendChild(searchInput);
      dropdown.appendChild(searchWrapper);
    }

    // Create options list
    const optionsContainer = document.createElement("div");
    optionsContainer.className = "custom-select-options";
    optionsContainer.setAttribute("role", "listbox");

    // Populate options
    const populateOptions = (filterText = "") => {
      optionsContainer.innerHTML = "";
      let visibleCount = 0;

      Array.from(select.options).forEach((opt) => {
        const text = opt.textContent;
        const value = opt.value;

        if (
          filterText &&
          !text.toLowerCase().includes(filterText.toLowerCase())
        ) {
          return;
        }

        visibleCount++;
        const customOpt = document.createElement("div");
        customOpt.className = "custom-select-option";
        customOpt.textContent = text;
        customOpt.setAttribute("data-value", value);
        customOpt.setAttribute("role", "option");
        customOpt.setAttribute(
          "aria-selected",
          opt.selected ? "true" : "false",
        );

        if (opt.selected) {
          customOpt.classList.add("selected");
        }

        // Select event
        customOpt.addEventListener("click", () => {
          select.value = value;
          const triggerText = trigger.querySelector(".trigger-text");
          if (triggerText) {
            triggerText.textContent = text;
          } else {
            trigger.textContent = text;
          }

          // Trigger change event on original select
          const event = new Event("change", { bubbles: true });
          select.dispatchEvent(event);

          closeDropdown();
        });

        optionsContainer.appendChild(customOpt);
      });

      // If no options match search
      if (visibleCount === 0) {
        const noResults = document.createElement("div");
        noResults.className = "custom-select-no-results";
        noResults.textContent =
          (currentTranslations && currentTranslations["select_no_results"]) ||
          "Không tìm thấy kết quả";
        optionsContainer.appendChild(noResults);
      }
    };

    populateOptions();
    dropdown.appendChild(optionsContainer);
    wrapper.appendChild(trigger);
    wrapper.appendChild(dropdown);

    // Insert wrapper in DOM after original select
    select.parentNode.insertBefore(wrapper, select.nextSibling);

    // Toggle dropdown
    const openDropdown = () => {
      // Close other selects first
      document
        .querySelectorAll(".custom-select-wrapper.open")
        .forEach((openSel) => {
          if (openSel !== wrapper) openSel.classList.remove("open");
        });

      wrapper.classList.add("open");
      trigger.setAttribute("aria-expanded", "true");
      if (searchInput) {
        searchInput.value = "";
        populateOptions();
        setTimeout(() => searchInput.focus(), 50);
      }
    };

    const closeDropdown = () => {
      wrapper.classList.remove("open");
      trigger.setAttribute("aria-expanded", "false");
    };

    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = wrapper.classList.contains("open");
      if (isOpen) {
        closeDropdown();
      } else {
        openDropdown();
      }
    });

    // Search filtering handler
    if (searchInput) {
      searchInput.addEventListener("click", (e) => e.stopPropagation());
      searchInput.addEventListener("input", (e) => {
        populateOptions(e.target.value);
      });
    }

    // Close on click outside
    document.addEventListener("click", (e) => {
      if (!wrapper.contains(e.target)) {
        closeDropdown();
      }
    });

    // Sync if original select is changed externally (e.g. by reset form or translation script)
    const syncSelect = () => {
      const selectedOpt = select.options[select.selectedIndex];
      if (selectedOpt) {
        const triggerText = trigger.querySelector(".trigger-text");
        if (triggerText) {
          triggerText.textContent = selectedOpt.textContent;
        } else {
          trigger.textContent = selectedOpt.textContent;
        }
        // Re-populate options with updated translated texts
        populateOptions();
      }
    };

    select.addEventListener("change", syncSelect);
    document.addEventListener("localeChanged", syncSelect);
  });
}

/**
 * Dynamic Back to Top Button with Smooth Scroll
 */
function initBackToTop() {
  const btn = document.createElement("button");
  btn.className = "back-to-top";
  btn.id = "back-to-top-btn";
  btn.setAttribute("aria-label", "Back to top");
  btn.setAttribute("data-i18n-aria-label", "back_to_top_aria");

  btn.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="18 15 12 9 6 15"></polyline>
    </svg>
  `;

  document.body.appendChild(btn);

  const threshold = 400;

  const toggleBtnVisibility = () => {
    if (window.scrollY > threshold) {
      btn.classList.add("show");
    } else {
      btn.classList.remove("show");
    }
  };

  window.addEventListener("scroll", toggleBtnVisibility);

  btn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  if (
    window.currentTranslations &&
    window.currentTranslations["back_to_top_aria"]
  ) {
    btn.setAttribute(
      "aria-label",
      window.currentTranslations["back_to_top_aria"],
    );
  }
}
