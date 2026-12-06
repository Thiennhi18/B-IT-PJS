// Tìm kiếm các Exercise theo tên hoặc số bài trên trang danh sách Lab.
document.addEventListener("DOMContentLoaded", function () {
    const search = document.getElementById("exerciseSearch");
    if (!search) return;

    const cards = document.querySelectorAll(".exercise-card");
    const noResults = document.getElementById("noResults");
    search.addEventListener("input", function () {
        const query = search.value.trim().toLowerCase();
        let visible = 0;
        cards.forEach(function (card) {
            const matches = card.textContent.toLowerCase().includes(query);
            card.hidden = !matches;
            if (matches) visible++;
        });
        noResults.hidden = visible !== 0;
    });
});
