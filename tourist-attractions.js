document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("attractionModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalDetails = document.getElementById("modalDetails");
  const closeModal = document.querySelector(".modal-close");

  function t(key, fallback) {
    if (window.translations && window.currentLang) {
      return window.translations[window.currentLang][key] || fallback;
    }
    return fallback;
  }

  const attractionDetails = {
    city: {
      titleKey: "ta_city_title",
      detailsKey: "ta_city_modal",
      title: "Saarbrücken City Centre",
      details:
        "The city centre offers shops, cafés, restaurants, cultural sights and a lively atmosphere for guests exploring Saarbrücken.",
    },

    garden: {
      titleKey: "ta_garden_title",
      detailsKey: "ta_garden_modal",
      title: "Deutsch-Französischer Garten",
      details:
        "A popular park and leisure area with gardens, walking paths and a strong German-French cultural connection.",
    },

    castle: {
      titleKey: "ta_castle_title",
      detailsKey: "ta_castle_modal",
      title: "Saarbrücken Castle",
      details:
        "A historic landmark overlooking the city, ideal for guests interested in Saarbrücken’s history and architecture.",
    },

    ludwigskirche: {
      titleKey: "ta_ludwigskirche_title",
      detailsKey: "ta_ludwigskirche_modal",
      title: "Ludwigskirche",
      details:
        "A beautiful baroque church and one of Saarbrücken’s most important architectural landmarks.",
    },

    ironworks: {
      titleKey: "ta_ironworks_title",
      detailsKey: "ta_ironworks_modal",
      title: "Völklingen Ironworks",
      details:
        "A UNESCO World Heritage Site and impressive industrial monument offering exhibitions, history and cultural events.",
    },

    therme: {
      titleKey: "ta_therme_title",
      detailsKey: "ta_therme_modal",
      title: "Saarland Therme",
      details:
        "A relaxing thermal spa destination for wellness, bathing and peaceful time out during your Saarland stay.",
    },

    border: {
      titleKey: "ta_border_title",
      detailsKey: "ta_border_modal",
      title: "French Border Region",
      details:
        "Explore the nearby French border and the Alsace/Lorraine region for cross-border culture, day trips and local discoveries.",
    },
  };

  document.querySelectorAll(".details-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.attraction;
      const item = attractionDetails[key];

      if (!item) return;

      modalTitle.textContent = t(item.titleKey, item.title);
      modalDetails.textContent = t(item.detailsKey, item.details);

      modal.classList.add("active");
    });
  });

  closeModal.onclick = () => modal.classList.remove("active");

  modal.onclick = (e) => {
    if (e.target === modal) {
      modal.classList.remove("active");
    }
  };
});