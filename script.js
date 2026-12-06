const scheduleSection = document.querySelector("#grafik");
const ticketButtons = document.querySelectorAll(".tickets__button");
const ticketsSection = document.querySelector("#tickets");

// 1. Динамічне створення блоку швидкого вибору обраного квитка
const selectionBox = document.createElement("div");
selectionBox.className = "ticket-selection";
selectionBox.textContent = "Квиток ще не обрано. Натисніть «Обрати квиток» на картці.";
ticketsSection.querySelector(".container").appendChild(selectionBox);

// 2. Зміна стилів та візуальне виділення при наведенні на блоки розкладу
const scheduleBoxes = document.querySelectorAll(".grafik__box");
scheduleBoxes.forEach((box) => {
  box.addEventListener("mouseenter", () => {
    box.style.borderColor = "#fbbf24";
  });
  box.addEventListener("mouseleave", () => {
    box.style.borderColor = "#374151";
  });
});

// 3. Обробка кліків по кнопках квитків, зміна станів і вивід у консоль
ticketButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".tickets__item");
    const title = card.querySelector(".tickets__subtitle").textContent.trim();
    const price = card.querySelector(".tickets__desc--money").textContent.trim();

    document.querySelectorAll(".tickets__item").forEach((item) => {
      item.classList.remove("tickets__item--selected");
    });
    card.classList.add("tickets__item--selected");

    selectionBox.textContent = `Обрано: ${title} (${price})`;
    selectionBox.style.color = "#fbbf24";

    console.log("Обраний квиток:", { title, price });
  });
});

if (scheduleSection) {
  console.log("Скрипт ініціалізовано: секція розкладу знайдена");
}