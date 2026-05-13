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

  const suiteDetails = {
    business: {
      titleKey: "suites_business_title",
      detailsKey: "suites_business_modal",
      title: "Business Suite",
      details:
        "A spacious suite-style option for business travellers with comfortable bedding, free Wi-Fi, flat-screen TV, workspace desk, modern bathroom amenities and easy access to transport connections.",
    },

    comfort: {
      titleKey: "suites_comfort_title",
      detailsKey: "suites_comfort_modal",
      title: "Comfort Suite",
      details:
        "A relaxed and spacious accommodation option designed for comfort, with modern amenities, practical layouts and a welcoming atmosphere.",
    },

    family: {
      titleKey: "suites_family_title",
      detailsKey: "suites_family_modal",
      title: "Family Suite",
      details:
        "A family-friendly suite-style room with extra space, comfortable bedding, free Wi-Fi, flat-screen TV and pet-friendly options available.",
    },

    group: {
      titleKey: "suites_group_title",
      detailsKey: "suites_group_modal",
      title: "Group Suite",
      details:
        "A practical spacious option for groups, coach tours or longer stays, supported by group dining facilities, free parking and convenient hotel services.",
    },

    superior: {
      titleKey: "suites_superior_title",
      detailsKey: "suites_superior_modal",
      title: "Superior Suite",
      details:
        "Inspired by the Superior Room category, this spacious suite-style option offers added comfort for business and leisure guests staying in Saarbrücken Süd.",
    },
  };

  document.querySelectorAll(".details-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const type = btn.dataset.room;
      const suite = suiteDetails[type];

      if (!suite) return;

      modalTitle.textContent = t(suite.titleKey, suite.title);
      modalDetails.textContent = t(suite.detailsKey, suite.details);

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
      { threshold: 0.15 }
    );

    animatedElements.forEach((el) => observer.observe(el));
  }

  const filterButtons = document.querySelectorAll(".filter-btn");
  const roomCards = document.querySelectorAll(".room-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.getAttribute("data-filter");

      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      roomCards.forEach((card) => {
        const type = card.getAttribute("data-type");

        if (filter === "all" || type === filter) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    });
  });
});