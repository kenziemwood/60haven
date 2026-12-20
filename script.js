(function () {
  const header = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Sticky header state
  const updateHeader = () => {
    if (!header) return;
    if (window.scrollY > 48 || mobileDrawer?.classList.contains("is-open")) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  };

  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  // Mobile menu toggle
  const setMenuOpen = (open) => {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.classList.toggle("is-open", open);
    mobileDrawer.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
    updateHeader();
  };

  menuToggle?.addEventListener("click", () => {
    setMenuOpen(!mobileDrawer.classList.contains("is-open"));
  });

  mobileDrawer?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  // Scroll reveal
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // Portfolio modal
  const modal = document.getElementById("projectModal");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalClose = document.getElementById("modalClose");
  const modalImage = document.getElementById("modalImage");
  const modalLocation = document.getElementById("modalLocation");
  const modalTitle = document.getElementById("modalTitle");
  const modalScope = document.getElementById("modalScope");
  const modalMaterials = document.getElementById("modalMaterials");

  const openModal = (card) => {
    if (!modal) return;
    modalImage.src = card.dataset.image || "";
    modalImage.alt = card.dataset.title || "";
    modalLocation.textContent = card.dataset.location || "";
    modalTitle.textContent = card.dataset.title || "";
    modalScope.textContent = card.dataset.scope || "";
    modalMaterials.textContent = card.dataset.materials || "";
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  document.querySelectorAll(".project-card").forEach((card) => {
    card.querySelector(".project-trigger")?.addEventListener("click", () => openModal(card));
  });

  modalBackdrop?.addEventListener("click", closeModal);
  modalClose?.addEventListener("click", closeModal);
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (modal?.classList.contains("is-open")) closeModal();
      if (mobileDrawer?.classList.contains("is-open")) setMenuOpen(false);
    }
  });

  // Inquiry form — opens pre-filled email to kenzie@60haven.com with clean inline confirmation
  const form = document.getElementById("inquireForm");
  const status = document.getElementById("formStatus");

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const location = document.getElementById("location").value.trim();
    const inquiryType = document.getElementById("inquiryType").value;
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      status.textContent = "Please complete your name, email, and project details.";
      return;
    }

    const subject = encodeURIComponent(`60 Haven Inquiry — ${inquiryType} (${name})`);
    const bodyLines = [
      `Name: ${name}`,
      `Email: ${email}`,
      location ? `Project Location: ${location}` : null,
      `Inquiry Type: ${inquiryType}`,
      "",
      "Project Details:",
      message
    ].filter((line) => line !== null);

    const mailtoHref = `mailto:kenzie@60haven.com?subject=${subject}&body=${encodeURIComponent(
      bodyLines.join("\n")
    )}`;

    status.innerHTML = `Thank you, ${name.replace(/[<>&"]/g, "")}. Your email client should open a prepared note to <a href="${mailtoHref}">kenzie@60haven.com</a>. If it does not open automatically, click the email link to send.`;
    window.location.href = mailtoHref;
  });
})();
