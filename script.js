document.addEventListener("DOMContentLoaded", () => {
  /* =========================================================
     CONFIG & SETUP
     ========================================================= */
  const SHIVARCH_EMAIL = "collaborations.shivarch@gmail.com";
  const INSTAGRAM_URL = "https://instagram.com/shivarch.ig";
  const DEFAULT_EMAIL_SUBJECT = "Interested to work with shivarch.";

  // Initialize AOS (Animate On Scroll) library safely with smooth settings
  if (typeof AOS !== "undefined") {
    AOS.init({
      once: true,
      duration: 800,
      offset: 50,
      easing: "cubic-bezier(0.16, 1, 0.3, 1)"
    });
  }

  // Initialize Lucide icons safely
  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }

  /* =========================================================
     STATE & CLIPBOARD / MAILTO HELPERS
     ========================================================= */
  let currentType = "brand";
  let activeSubject = DEFAULT_EMAIL_SUBJECT;
  let activeBody = "";

  function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
  }

  function dispatchMailto(recipient, subject, bodyText) {
    const cleanBody = bodyText.replace(/\r\n/g, "\n").trim();
    const encodedSubject = encodeURIComponent(subject);
    const encodedBody = encodeURIComponent(cleanBody);
    const mailtoUri = `mailto:${recipient}?subject=${encodedSubject}&body=${encodedBody}`;

    const tempAnchor = document.createElement("a");
    tempAnchor.setAttribute("href", mailtoUri);
    tempAnchor.setAttribute("target", "_self");
    tempAnchor.style.display = "none";
    document.body.appendChild(tempAnchor);
    tempAnchor.click();

    setTimeout(() => {
      if (document.body.contains(tempAnchor)) {
        document.body.removeChild(tempAnchor);
      }
    }, 200);
  }

  /* =========================================================
     MOBILE NAVIGATION DRAWER
     ========================================================= */
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileMenu = document.getElementById("mobileMenu");

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
    });

    document.querySelectorAll(".mobile-link").forEach(link => {
      link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
      });
    });
  }

  /* =========================================================
     CREATOR FILTER SYSTEM WITH FADE ANIMATION
     ========================================================= */
  const nicheButtons = document.querySelectorAll(".niche-btn");
  const creatorCards = document.querySelectorAll(".creator-card");

  nicheButtons.forEach(button => {
    button.addEventListener("click", () => {
      const selected = button.dataset.niche;

      // Update button active state styling with smooth transition
      nicheButtons.forEach(btn => {
        btn.classList.remove("bg-brand-500", "text-white", "shadow-sm");
        btn.classList.add("bg-white/5", "border", "border-white/10", "text-muted");
      });

      button.classList.remove("bg-white/5", "border", "border-white/10", "text-muted");
      button.classList.add("bg-brand-500", "text-white", "shadow-sm");

      // Filter visible creator cards with smooth transition effect
      creatorCards.forEach(card => {
        const niche = card.dataset.niche;
        if (selected === "all" || niche === selected) {
          card.style.opacity = "0";
          card.classList.remove("hidden");
          setTimeout(() => {
            card.style.transition = "opacity 0.4s ease, transform 0.4s ease";
            card.style.opacity = "1";
          }, 50);
        } else {
          card.style.opacity = "0";
          setTimeout(() => {
            card.classList.add("hidden");
          }, 300);
        }
      });
    });
  });

  /* =========================================================
     MODALS & GUIDE CONTROLLER
     ========================================================= */
  const modal = document.getElementById("campaignModal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const brandFormContainer = document.getElementById("brandFormContainer");
  const creatorFormContainer = document.getElementById("creatorFormContainer");
  const constructionContainer = document.getElementById("constructionContainer");
  const brandForm = document.getElementById("brandForm");
  const creatorForm = document.getElementById("creatorForm");
  const emailButton = document.getElementById("emailButton");
  const backToFormBtn = document.getElementById("backToFormBtn");

  // Step-by-step guide modal elements
  const emailGuideModal = document.getElementById("emailGuideModal");
  const closeGuideModalBtn = document.getElementById("closeGuideModalBtn");
  const copyEmailOnlyBtn = document.getElementById("copyEmailOnlyBtn");
  const copyWholeDraftBtn = document.getElementById("copyWholeDraftBtn");
  const guideGmailBtn = document.getElementById("guideGmailBtn");
  const guideMailtoBtn = document.getElementById("guideMailtoBtn");

  function openModal(type) {
    currentType = type;
    if (!modal) return;

    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.style.overflow = "hidden";

    if (type === "brand") {
      brandFormContainer?.classList.remove("hidden");
      creatorFormContainer?.classList.add("hidden");
    } else {
      creatorFormContainer?.classList.remove("hidden");
      brandFormContainer?.classList.add("hidden");
    }
    constructionContainer?.classList.add("hidden");

    if (typeof lucide !== "undefined") {
      lucide.createIcons();
    }
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.style.overflow = "";
  }

  function openGuideModal() {
    if (!emailGuideModal) return;

    const encodedSubject = encodeURIComponent(DEFAULT_EMAIL_SUBJECT);
    const encodedBody = encodeURIComponent(activeBody.replace(/\r\n/g, "\n").trim());
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${SHIVARCH_EMAIL}&su=${encodedSubject}&body=${encodedBody}`;
    const mailtoUrl = `mailto:${SHIVARCH_EMAIL}?subject=${encodedSubject}&body=${encodedBody}`;

    if (guideGmailBtn) guideGmailBtn.setAttribute("href", gmailUrl);
    if (guideMailtoBtn) guideMailtoBtn.setAttribute("href", mailtoUrl);

    emailGuideModal.classList.remove("hidden");
    emailGuideModal.classList.add("flex");

    if (typeof lucide !== "undefined") {
      lucide.createIcons();
    }
  }

  function closeGuideModal() {
    if (!emailGuideModal) return;
    emailGuideModal.classList.add("hidden");
    emailGuideModal.classList.remove("flex");
  }

  // Bind modal open triggers
  document.querySelectorAll(".openBrandModalBtn").forEach(btn => {
    btn.addEventListener("click", () => openModal("brand"));
  });

  document.querySelectorAll(".openCreatorModalBtn").forEach(btn => {
    btn.addEventListener("click", () => openModal("creator"));
  });

  // Bind modal close triggers
  if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);
  if (closeGuideModalBtn) closeGuideModalBtn.addEventListener("click", closeGuideModal);

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  if (emailGuideModal) {
    emailGuideModal.addEventListener("click", (e) => {
      if (e.target === emailGuideModal) closeGuideModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      closeGuideModal();
    }
  });

  /* =========================================================
     FORM SUBMISSION HANDLERS
     ========================================================= */
  function showConstructionScreen() {
    brandFormContainer?.classList.add("hidden");
    creatorFormContainer?.classList.add("hidden");
    constructionContainer?.classList.remove("hidden");

    if (typeof lucide !== "undefined") {
      lucide.createIcons();
    }
  }

  if (brandForm) {
    brandForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const formData = new FormData(brandForm);

      const brandName = formData.get("brandName") || "";
      const contactName = formData.get("contactName") || "";
      const email = formData.get("email") || "";
      const whatsapp = formData.get("whatsapp") || "";
      const niche = formData.get("niche") || "";
      const requirements = formData.get("requirements") || "";

      activeSubject = DEFAULT_EMAIL_SUBJECT;
      activeBody = `Hello shivarch. Team,

I am interested in working with shivarch. as a brand.

BRAND DETAILS
-------------------------
Brand Name: ${brandName}
Contact Person: ${contactName}
Work Email: ${email}
WhatsApp: ${whatsapp}
Niche/Category: ${niche}

CAMPAIGN REQUIREMENTS
-------------------------
${requirements}

Please get in touch with us for further steps.

Regards,
${contactName}`;

      copyToClipboard(`To: ${SHIVARCH_EMAIL}\nSubject: ${activeSubject}\n\n${activeBody}`);
      showConstructionScreen();
    });
  }

  if (creatorForm) {
    creatorForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const formData = new FormData(creatorForm);

      const name = formData.get("name") || "";
      const social = formData.get("social") || "";
      const email = formData.get("email") || "";
      const whatsapp = formData.get("whatsapp") || "";
      const niche = formData.get("niche") || "";
      const followers = formData.get("followers") || "";

      activeSubject = DEFAULT_EMAIL_SUBJECT;
      activeBody = `Hello shivarch. Team,

I would like to join the shivarch. Creator Network.

CREATOR DETAILS
-------------------------
Full Name: ${name}
Social Media Link: ${social}
Email Address: ${email}
WhatsApp: ${whatsapp}
Primary Niche: ${niche}
Follower Count: ${followers}

Please review my profile for potential brand collaborations.

Regards,
${name}`;

      copyToClipboard(`To: ${SHIVARCH_EMAIL}\nSubject: ${activeSubject}\n\n${activeBody}`);
      showConstructionScreen();
    });
  }

  /* =========================================================
     MODAL ACTION BUTTONS
     ========================================================= */
  if (emailButton) {
    emailButton.addEventListener("click", () => {
      dispatchMailto(SHIVARCH_EMAIL, activeSubject, activeBody);
      openGuideModal();
    });
  }

  if (copyEmailOnlyBtn) {
    copyEmailOnlyBtn.addEventListener("click", () => {
      copyToClipboard(SHIVARCH_EMAIL);
      copyEmailOnlyBtn.textContent = "Copied!";
      setTimeout(() => {
        copyEmailOnlyBtn.textContent = "Copy Email";
      }, 2000);
    });
  }

  if (copyWholeDraftBtn) {
    copyWholeDraftBtn.addEventListener("click", () => {
      copyToClipboard(`To: ${SHIVARCH_EMAIL}\nSubject: ${activeSubject}\n\n${activeBody}`);
      copyWholeDraftBtn.innerHTML = `<i data-lucide="check" class="w-4 h-4 text-green-400"></i> Draft Details Copied!`;
      if (typeof lucide !== "undefined") lucide.createIcons();

      setTimeout(() => {
        copyWholeDraftBtn.innerHTML = `<i data-lucide="copy" class="w-4 h-4"></i> Re-copy Draft Info to Clipboard`;
        if (typeof lucide !== "undefined") lucide.createIcons();
      }, 2500);
    });
  }

  if (backToFormBtn) {
    backToFormBtn.addEventListener("click", () => {
      constructionContainer?.classList.add("hidden");
      if (currentType === "brand") {
        brandFormContainer?.classList.remove("hidden");
      } else {
        creatorFormContainer?.classList.remove("hidden");
      }
    });
  }

  // Instagram Bindings
  document.querySelectorAll(`a[href="${INSTAGRAM_URL}"]`).forEach(link => {
    link.setAttribute("href", INSTAGRAM_URL);
  });
});