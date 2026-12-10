// Front-end demo interactions. Replace sample job cards with verified vacancies.
const searchForm = document.getElementById("searchForm");
const keywordInput = document.getElementById("keyword");
const citySelect = document.getElementById("city");
const jobCards = [...document.querySelectorAll(".job-card")];
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");

function filterJobs(keyword = "", city = "") {
  const term = keyword.trim().toLowerCase();
  const selectedCity = city.trim().toLowerCase();
  let visible = 0;

  jobCards.forEach((card) => {
    const searchableText = `${card.dataset.title} ${card.dataset.category} ${card.textContent}`.toLowerCase();
    const matchesKeyword = !term || searchableText.includes(term);
    const matchesCity = !selectedCity || card.dataset.city === selectedCity;
    const show = matchesKeyword && matchesCity;
    card.hidden = !show;
    if (show) visible += 1;
  });

  resultCount.textContent = `Showing ${visible} of ${jobCards.length} sample jobs`;
  emptyState.hidden = visible !== 0;
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  filterJobs(keywordInput.value, citySelect.value);
});

document.querySelectorAll("[data-filter]").forEach((link) => {
  link.addEventListener("click", () => {
    const filter = link.dataset.filter.toLowerCase();
    keywordInput.value = filter === "government" ? "" : filter;
    filterJobs(keywordInput.value, "");
    if (filter === "government") {
      jobCards.forEach((card) => {
        const isGovernment = card.querySelector(".tag")?.classList.contains("government");
        card.hidden = !isGovernment;
      });
      const visible = jobCards.filter((card) => !card.hidden).length;
      resultCount.textContent = `Showing ${visible} of ${jobCards.length} sample jobs`;
      emptyState.hidden = visible !== 0;
    }
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
