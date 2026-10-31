const businessModal = document.querySelector(".business_modal--content");
const openBusinessModal = document.getElementById("openBusinessModal");
const closeBusinessModal = document.getElementById("closeBusinessModal");

openBusinessModal.addEventListener("click", () => {
    businessModal.classList.add("active");
});

closeBusinessModal.addEventListener("click", () => {
    businessModal.classList.remove("active");
});

businessModal.addEventListener("click", (event) => {
    if (event.target === businessModal) {
        businessModal.classList.remove("active");
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        businessModal.classList.remove("active");
    }
});