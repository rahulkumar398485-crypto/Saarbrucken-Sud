document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("roomModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalDetails = document.getElementById("modalDetails");
  const closeModal = document.querySelector(".modal-close");

  function t(key, fallback) {
    if (window.translations && window.currentLang) {
      return window.translations[window.currentLang][key] || fallback;
    }
    return fallback;
  }

  const roomDetails = {
    single: {
      titleKey: "rooms_single_title",
      detailsKey: "rooms_single_modal",
      title: "Standard Single Room",
      details:
        "A comfortable room for solo travellers, business guests and short stopovers. Features include comfortable bedding, free Wi-Fi, flat-screen TV, workspace desk and modern bathroom amenities.",
    },

    double: {
      titleKey: "rooms_double_title",
      detailsKey: "rooms_double_modal",
      title: "Standard Double Room",
      details:
        "A practical room for two guests with comfortable bedding, free Wi-Fi, flat-screen TV, workspace desk, modern bathroom amenities and a relaxed stay experience.",
    },

    twin: {
      titleKey: "rooms_twin_title",
      detailsKey: "rooms_twin_modal",
      title: "Twin Room",
      details:
        "Ideal for colleagues, friends and group travellers. The Twin Room offers separate beds, free Wi-Fi, flat-screen TV, workspace desk and a comfortable layout.",
    },

    superior: {
      titleKey: "rooms_superior_title",
      detailsKey: "rooms_superior_modal",
      title: "Superior Room",
      details:
        "A spacious room option for guests who prefer added comfort. Includes comfortable bedding, free Wi-Fi, flat-screen TV, workspace desk, modern bathroom amenities and a relaxed atmosphere.",
    },

    family: {
      titleKey: "rooms_family_title",
      detailsKey: "rooms_family_modal",
      title: "Family Room",
      details:
        "A spacious room for families or longer stays, offering comfortable bedding, free Wi-Fi, flat-screen TV, modern bathroom amenities, practical layouts and pet-friendly options available.",
    },
  };

  document.querySelectorAll(".details-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const roomType = button.dataset.room;
      const room = roomDetails[roomType];

      if (!room) return;

      modalTitle.textContent = t(room.titleKey, room.title);
      modalDetails.textContent = t(room.detailsKey, room.details);

      modal.classList.add("active");
    });
  });

  if (closeModal) {
    closeModal.addEventListener("click", () => {
      modal.classList.remove("active");
    });
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.classList.remove("active");
      }
    });
  }

  const filterButtons = document.querySelectorAll(".filter-btn");
  const roomCards = document.querySelectorAll(".room-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;

      filterButtons.forEach((btn) => {
        btn.classList.remove("active");
      });

      button.classList.add("active");

      roomCards.forEach((card) => {
        const type = card.dataset.type;

        if (filter === "all" || filter === type) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  const animatedElements = document.querySelectorAll("[data-animate]");

  if (animatedElements.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.15 },
    );

    animatedElements.forEach((el) => observer.observe(el));
  }
});