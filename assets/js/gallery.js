(() => {
  const dialog = document.getElementById("gallery-lightbox");
  const triggers = Array.from(document.querySelectorAll("[data-lightbox-trigger]"));

  if (dialog && triggers.length > 0 && typeof dialog.showModal === "function") {
    const imgEl = document.getElementById("lightbox-image");
    const titleEl = document.getElementById("lightbox-title");
    const mediumEl = document.getElementById("lightbox-medium");
    const counterEl = document.getElementById("lightbox-counter");
    const inquireEl = document.getElementById("lightbox-inquire");
    const closeBtn = dialog.querySelector(".lightbox-close");
    const prevBtn = dialog.querySelector(".lightbox-prev");
    const nextBtn = dialog.querySelector(".lightbox-next");
    const baseContactHref = inquireEl ? inquireEl.getAttribute("href") : "/contact/";

    let activeIndex = 0;

    const showItem = (index) => {
      activeIndex = (index + triggers.length) % triggers.length;
      const el = triggers[activeIndex];
      const src = el.getAttribute("href");
      const title = el.dataset.title || "Untitled Work";
      const medium = el.dataset.medium || "Original Artwork";
      const alt = el.dataset.alt || title;

      imgEl.src = src;
      imgEl.alt = alt;
      titleEl.textContent = title;
      mediumEl.textContent = medium;
      counterEl.textContent = `${activeIndex + 1} / ${triggers.length}`;

      if (inquireEl) {
        if (el.dataset.inquirable === "false") {
          inquireEl.hidden = true;
        } else {
          inquireEl.hidden = false;
          const separator = baseContactHref.includes("?") ? "&" : "?";
          inquireEl.setAttribute("href", `${baseContactHref}${separator}artwork=${encodeURIComponent(title)}`);
        }
      }
    };

    triggers.forEach((trigger, index) => {
      trigger.addEventListener("click", (event) => {
        event.preventDefault();
        showItem(index);
        dialog.showModal();
      });
    });

    closeBtn?.addEventListener("click", () => dialog.close());
    prevBtn?.addEventListener("click", () => showItem(activeIndex - 1));
    nextBtn?.addEventListener("click", () => showItem(activeIndex + 1));

    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        dialog.close();
      }
    });

    dialog.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        showItem(activeIndex - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        showItem(activeIndex + 1);
      }
    });
  }

  // Pre-fill artwork or commission inquiry field and FormSubmit helpers on /contact/
  const params = new URLSearchParams(window.location.search);
  const artworkParam = params.get("artwork");
  const commissionParam = params.get("commission");
  const subjectInput = document.getElementById("contact-artwork");
  const topicSelect = document.getElementById("contact-topic");
  const hiddenSubject = document.getElementById("contact-subject");
  const sentNotice = document.getElementById("contact-sent");

  if (params.get("sent") === "1" && sentNotice) {
    sentNotice.hidden = false;
  }

  if (artworkParam && subjectInput) {
    subjectInput.value = artworkParam;
    if (topicSelect) {
      topicSelect.value = "Available Artwork Inquiry";
    }
  } else if (commissionParam && subjectInput) {
    subjectInput.value = `Commission inspired by ${commissionParam}`;
    if (topicSelect) {
      topicSelect.value = "Commission Inquiry";
    }
  }

  if (hiddenSubject && topicSelect) {
    const syncSubject = () => {
      const piece = subjectInput ? subjectInput.value.trim() : "";
      hiddenSubject.value = piece
        ? `${topicSelect.value}: ${piece} — Laurie Hewitt Art`
        : `${topicSelect.value} — Laurie Hewitt Art`;
    };
    topicSelect.addEventListener("change", syncSubject);
    subjectInput?.addEventListener("input", syncSubject);
    syncSubject();
  }
})();
