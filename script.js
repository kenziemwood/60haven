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

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileDrawer?.classList.contains("is-open")) {
      setMenuOpen(false);
    }
  });

  // Inquiry form — submits directly via FormSubmit to kenzie@60haven.com
  const form = document.getElementById("inquireForm");
  const status = document.getElementById("formStatus");
  const submitBtn = form?.querySelector('button[type="submit"]');

  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const location = document.getElementById("location").value.trim();
    const inquiryType = document.getElementById("inquiryType").value;
    const message = document.getElementById("message").value.trim();
    const honey = form.querySelector('input[name="_honey"]')?.value || "";

    if (honey) return;

    if (!name || !email || !message) {
      status.textContent = "Please complete your name, email, and project details.";
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";
    }
    status.textContent = "";

    try {
      const response = await fetch("https://formsubmit.co/ajax/kenzie@60haven.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          name,
          email,
          location: location || "Not specified",
          inquiry_type: inquiryType,
          message,
          _subject: `60 Haven Inquiry — ${inquiryType} (${name})`,
          _replyto: email,
          _template: "table"
        })
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      form.reset();
      status.textContent = `Thank you, ${name}. Your inquiry has been received—Kenzie will be in touch shortly.`;
    } catch {
      const fallbackSubject = encodeURIComponent(`60 Haven Inquiry — ${inquiryType} (${name})`);
      const fallbackBody = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nLocation: ${location || "Not specified"}\nInquiry Type: ${inquiryType}\n\n${message}`
      );
      status.innerHTML = `We couldn't submit automatically right now. Please send your note directly to <a href="mailto:kenzie@60haven.com?subject=${fallbackSubject}&body=${fallbackBody}">kenzie@60haven.com</a>.`;
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Inquiry";
      }
    }
  });
})();
