document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("facilityModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalDetails = document.getElementById("modalDetails");
  const closeModal = document.querySelector(".modal-close");

  function t(key, fallback) {
    if (window.translations && window.currentLang) {
      return window.translations[window.currentLang][key] || fallback;
    }
    return fallback;
  }

  const facilityDetails = {
    outdoor: {
      key: "pool_outdoor_modal",
      details:
        "The seasonal outdoor pool offers guests a refreshing place to relax during warmer months at Sunday Hotel Saarbrücken Süd.",
    },
    relax: {
      key: "pool_relax_modal",
      details:
        "The outdoor relaxation area is ideal after business appointments, city sightseeing, group travel or a long journey.",
    },
    family: {
      key: "pool_family_modal",
      details:
        "Families can enjoy a pleasant seasonal leisure option while staying at the hotel. Pool availability may depend on season and weather.",
    },
    stay: {
      key: "pool_stay_modal",
      details:
        "Combine pool time with comfortable rooms, dining, free parking, pet-friendly options and easy access to Saarbrücken city centre.",
    },
  };

  document.querySelectorAll(".details-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const facility = btn.dataset.facility;

      modalTitle.textContent =
        btn.parentElement.querySelector("h3").textContent;

      const item = facilityDetails[facility];

      modalDetails.textContent = item ? t(item.key, item.details) : "";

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

  if (animatedElements.length === 0) return;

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
});