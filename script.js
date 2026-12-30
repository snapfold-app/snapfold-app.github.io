(function () {
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const langToggle = document.getElementById("langToggle");
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const activeFolderLabel = document.getElementById("activeFolderLabel");
  const gridFolderTitle = document.getElementById("gridFolderTitle");
  const mockFolders = document.querySelectorAll(".mock-folder");
  const screenTabs = document.querySelectorAll(".screen-tab");
  const screenPanels = document.querySelectorAll("[data-screen-panel]");
  const mockBookmarkBtn = document.getElementById("mockBookmarkBtn");
  const mockOpacitySlider = document.getElementById("mockOpacitySlider");
  const opacityValue = document.getElementById("opacityValue");
  const floatingBubbleDemo = document.getElementById("floatingBubbleDemo");
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const copyFeedback = document.getElementById("copyFeedback");
  const backToTop = document.getElementById("backToTop");
  const yearSpan = document.getElementById("year");

  // Dynamic footer year
  if (yearSpan) yearSpan.textContent = String(new Date().getFullYear());

  // Theme preference (persisted)
  const storedTheme = localStorage.getItem("snapfold-theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  root.setAttribute("data-theme", storedTheme || (prefersDark ? "dark" : "light"));

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("snapfold-theme", next);
    });
  }

  // English / Hinglish live switcher
  const hiMap = {
    nav_features: "Features",
    nav_shots: "Screenshots",
    nav_compare: "Compare",
    nav_how: "Kaise Kaam Kare",
    nav_privacy: "Privacy",
    nav_faq: "FAQ",
    nav_get: "App Lo",
    nav_get_full: "Snapfold Download",
    hero_eyebrow: "Android 11+ • Version 1.0.10",
    hero_lead: "Gallery mein study notes, bills aur ideas dhoondhne ka jhanjhat khatam! Snapfold ke lightweight floating shutter se har screenshot seedha tumhare selected folder mein save hota hai — 100% phone ke andar.",
    hero_dl: "Android ke liye Download",
    hero_explore: "Features Dekho",
    pill_local: "100% local storage",
    pill_export: "PDF aur ZIP export",
    tab_home: "Home",
    tab_grid: "Grid",
    tab_slider: "Slides",
    tab_settings: "Settings",
    mockup_hint: "Upar tabs dabakar Home, Grid, Slides aur Settings live try karo.",
    stat_1: "Floating shutter capture",
    stat_2: "Pages ek streaming PDF mein",
    stat_3: "JPEG, PNG aur WEBP support",
    stat_4: "Saved: Pictures/Snapfold/",
    tag_features: "FEATURES",
    feat_title: "Screenshots ko clean aur study-ready rakhne ke liye sab kuch",
    feat_sub: "Students, researchers, designers aur roz dher saare screenshots lene walon ke liye specially banaya gaya.",
    f1_t: "Draggable Floating Shutter",
    f1_d: "Kisi bhi app ko chhode bina screenshot lo. Floating bar se hi folder switch ya naya folder banao aur opacity 20% se 100% set karo.",
    f2_t: "Smart Folder Organization",
    f2_d: "Folders banao, rename karo, search karo aur safely delete karo. Gallery ki existing photos bhi seedha Snapfold folder mein import karo.",
    f3_t: "Fast Grid & Zoom Slider",
    f3_d: "Bade folders ko 3-column grid ya full-screen swipe viewer mein smooth dekho — pinch-zoom, double-tap zoom, 90° rotate aur swipe-down back.",
    f4_t: "Bookmarks & Resume Session",
    f4_d: "Zaroori screenshots ko bookmark karke custom naam do, swipe left se hatao, ya Resume se seedha last-seen slide kholo.",
    f5_t: "PDF & ZIP Folder Export",
    f5_d: "Poore folder ko memory-safe streaming PDF (500 pages tak) ya ZIP file mein share karo — progress, cancel aur low-space guard ke saath.",
    f6_t: "Light, Dark & System Themes",
    f6_d: "Clean Material UI, haptic vibration, optional mini capture preview (instant Share & Open ke saath), aur full Light/Dark theme support.",
    tag_compare: "KYU SNAPFOLD?",
    tag_shots: "SCREENSHOTS",
    shots_title: "Snapfold ko real mein dekho",
    shots_sub: "Bada dekhne ke liye kisi bhi screenshot par tap karo.",
    shot_1: "Smart Floating Button",
    shot_2: "Folder Management",
    shot_3: "Settings & Formats",
    cmp_title: "Snapfold vs Normal Phone Screenshots",
    cmp_sub: "Dekho kitna time bachta hai jab screenshots capture hote hi apne aap organized ho jaate hain.",
    cmp_h_feat: "Kaam",
    cmp_h_norm: "Normal Gallery",
    cmp_r1: "Capture se pehle folder select karo",
    cmp_r1_n: "Sab ek hi jagah mix",
    cmp_r1_s: "1-tap floating folder picker",
    cmp_r2: "Study ke beech naya folder banao",
    cmp_r2_n: "App chhodke baad mein move karo",
    cmp_r2_s: "Inline folder creator overlay",
    cmp_r3: "Key slides bookmark & rename",
    cmp_r3_n: "Named bookmarks nahi milte",
    cmp_r3_s: "Named bookmarks + Resume",
    cmp_r4: "Poore folder ko PDF / ZIP export",
    cmp_r4_n: "Extra converter app chahiye",
    cmp_r4_s: "Built-in streaming PDF & ZIP",
    cmp_r5: "JPEG / PNG / WEBP format chuno",
    cmp_r5_n: "Fixed system format",
    cmp_r5_s: "Settings mein kabhi bhi badlo",
    tag_how: "KAISE KAAM KARE",
    how_title: "Bas 3 aasaan steps mein ready",
    how_sub: "Koi login nahi, koi cloud account nahi, seedha use karo.",
    s1_t: "Overlay Permission Do",
    s1_d: "Ek baar 'Display over other apps' allow karo taaki floating capture button dusre apps ke upar dikh sake.",
    s2_t: "Target Folder Chuno",
    s2_d: "Important Screenshots, Work jaisa folder chuno ya naya folder banao aur START CAPTURE dabao.",
    s3_t: "Snap, Review & Export",
    s3_d: "Kabhi bhi floating shutter dabao. Har screenshot sahi folder mein save hoga — Grid/Slides mein dekho ya PDF/ZIP share karo.",
    tag_eng: "REAL PHONES KE LIYE",
    eng_title: "Bade folders ke saath bhi smooth aur crash-free",
    eng_sub: "Zyada screenshots hone par kai apps lag ya crash kar jaati hain. Snapfold strong memory aur storage safety ke saath bana hai.",
    spec_title: "App Specifications",
    tag_privacy: "PRIVACY & PERMISSIONS",
    priv_title: "Har permission ke baare mein 100% transparency",
    priv_sub: "Tumhare screenshots tumhare phone mein hi rehte hain. Hum na screen video record karte hain, na upload karte hain.",
    dl_title: "Apne screenshots organize karne ke liye ready ho?",
    dl_sub: "Android 11+ par Snapfold install karo aur har study session ko clean, organized folder mein badlo.",
    dl_btn: "Google Play se Download",
    dl_safety: "Data Safety Dekho",
    dl_note: "Free to use • Ad-supported • No account required",
    faq_title: "Aksar pooche jaane wale sawaal",
    q1: "Snapfold ke screenshots kahan save hote hain?",
    q2: "Kya Snapfold screen ko video ki tarah record karta hai?",
    a2: "Nahi! Android system dialog standard MediaProjection prompt dikhata hai, par Snapfold sirf shutter dabane par ek single still image capture karta hai.",
    q3: "Kya main screenshot format change kar sakta hu?",
    q4: "Poore folder ko PDF ya ZIP mein kaise export kare?",
    q5: "Kya folder rename ya delete karna safe hai?",
    a5: "Haan! Snapfold scoped MediaStore permissions se sirf us folder ki exact files move ya delete karta hai — gallery ki baaki photos safe rehti hain.",
    tag_contact: "CONTACT & SUPPORT",
    cnt_title: "Feedback, bug report ya koi idea hai?",
    cnt_sub: "Developer ko seedha email karo. Android version aur phone model batane se bug fix aur fast hota hai.",
    cnt_email: "Developer ko Email Karo"
  };

  const hiHtmlMap = {
    hero_title: 'Screenshots seedha <span class="accent-text">smart folders</span> mein save karo.',
    eng_l1: "<strong>Constant-memory streaming PDF writer</strong> — page-by-page export, auto OOM fallback aur low-space guard ke saath.",
    eng_l2: "<strong>Tiered rapid-capture pipeline</strong> — tez screenshot bursts bina floating button lock hue handle karta hai.",
    eng_l3: "<strong>Windowed MediaStore pagination</strong> — deep bookmarks turant khulte hain aur 3-column grid smooth scroll hota hai.",
    eng_l4: "<strong>Foldable &amp; rotation aware</strong> — screen size change par capture engine aur button position auto-adjust hote hain.",
    a1: "Saare screenshots phone ki standard storage <code>Pictures/Snapfold/&lt;Folder Name&gt;/</code> mein locally save hote hain.",
    a3: "Haan! <strong>Settings &rarr; Screenshot Format</strong> mein jaake <strong>JPEG</strong>, <strong>PNG</strong>, ya <strong>WEBP</strong> choose kar sakte ho.",
    a4: "Pehle <strong>Settings &rarr; Share Format</strong> mein PDF ya ZIP chuno. Phir folder card ke <strong>&vellip;</strong> menu se <em>Share as PDF / ZIP</em> tap karo."
  };

  const enTextCache = {};
  const enHtmlCache = {};
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key) enTextCache[key] = el.textContent;
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (key) enHtmlCache[key] = el.innerHTML;
  });

  function applyLang(lang) {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key) return;
      el.textContent = lang === "hi" && hiMap[key] ? hiMap[key] : enTextCache[key];
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (!key) return;
      el.innerHTML = lang === "hi" && hiHtmlMap[key] ? hiHtmlMap[key] : enHtmlCache[key];
    });
    if (langToggle) {
      langToggle.textContent = lang === "hi" ? "हि / EN" : "EN / हि";
    }
    root.setAttribute("data-lang", lang);
    localStorage.setItem("snapfold-lang", lang);
  }

  const savedLang = localStorage.getItem("snapfold-lang") || "en";
  if (savedLang === "hi") applyLang("hi");

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-lang") === "hi" ? "en" : "hi";
      applyLang(next);
    });
  }

  // Mobile menu toggle
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = !mobileMenu.hasAttribute("hidden");
      if (isOpen) {
        mobileMenu.setAttribute("hidden", "");
        menuToggle.setAttribute("aria-expanded", "false");
      } else {
        mobileMenu.removeAttribute("hidden");
        menuToggle.setAttribute("aria-expanded", "true");
      }
    });
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.setAttribute("hidden", "");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Interactive 4-screen tabs
  if (screenTabs.length && screenPanels.length) {
    screenTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.getAttribute("data-screen");
        screenTabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", active ? "true" : "false");
        });
        screenPanels.forEach((panel) => {
          panel.classList.toggle("is-active", panel.getAttribute("data-screen-panel") === target);
        });
      });
    });
  }

  // Interactive phone mockup folder picker
  if (mockFolders.length && activeFolderLabel) {
    mockFolders.forEach((btn) => {
      btn.addEventListener("click", () => {
        mockFolders.forEach((item) => item.classList.remove("is-active"));
        btn.classList.add("is-active");
        const folderName = btn.getAttribute("data-folder");
        if (folderName) {
          activeFolderLabel.textContent = folderName;
          if (gridFolderTitle) gridFolderTitle.textContent = folderName;
        }
      });
    });
  }

  // Interactive segmented toggles in Settings mockup
  document.querySelectorAll("[data-seg]").forEach((group) => {
    const buttons = group.querySelectorAll("button");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
      });
    });
  });

  // Interactive bookmark toggle in Slides mockup
  if (mockBookmarkBtn) {
    mockBookmarkBtn.addEventListener("click", () => {
      mockBookmarkBtn.classList.toggle("is-saved");
    });
  }

  // Interactive opacity slider controlling floating bubble demo
  if (mockOpacitySlider && opacityValue && floatingBubbleDemo) {
    mockOpacitySlider.addEventListener("input", () => {
      const val = Number(mockOpacitySlider.value);
      opacityValue.textContent = val + "%";
      floatingBubbleDemo.style.opacity = String(val / 100);
    });
  }

  // Copy support email helper
  if (copyEmailBtn && copyFeedback) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.getAttribute("data-email") || "jjnpravin@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        copyFeedback.textContent = root.getAttribute("data-lang") === "hi" ? "Email clipboard mein copy ho gaya!" : "Email copied to clipboard!";
      } catch (_err) {
        copyFeedback.textContent = "Email: " + email;
      }
      window.setTimeout(() => {
        copyFeedback.textContent = "";
      }, 2800);
    });
  }

  // Lightbox modal for real app screenshots
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.setAttribute("hidden", "");
    if (lightboxImg) lightboxImg.setAttribute("src", "");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-lightbox]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!lightbox || !lightboxImg || !lightboxCaption) return;
      const src = btn.getAttribute("data-lightbox") || "";
      const caption = btn.getAttribute("data-caption") || "";
      lightboxImg.setAttribute("src", src);
      lightboxImg.setAttribute("alt", caption);
      lightboxCaption.textContent = caption;
      lightbox.removeAttribute("hidden");
      document.body.style.overflow = "hidden";
    });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox && !lightbox.hasAttribute("hidden")) closeLightbox();
  });

  // Back to top button
  if (backToTop) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 520) backToTop.removeAttribute("hidden");
      else backToTop.setAttribute("hidden", "");
    }, { passive: true });
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Scroll-reveal animation
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
})();
