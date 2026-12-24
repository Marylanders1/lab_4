
const browserInfo = {
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    language: navigator.language,
    screenWidth: screen.width,
    screenHeight: screen.height
};

// Зберігаємо інформацію в LocalStorage
localStorage.setItem(
    "browserInfo",
    JSON.stringify(browserInfo)
);

// Отримуємо інформацію з LocalStorage
const savedInfo = JSON.parse(
    localStorage.getItem("browserInfo")
);

// Виводимо інформацію у футер
const footer = document.getElementById("footer");

footer.innerHTML = `
    <h3>Інформація про систему</h3>
    <p>Браузер: ${savedInfo.userAgent}</p>
    <p>Платформа: ${savedInfo.platform}</p>
    <p>Мова: ${savedInfo.language}</p>
    <p>Ширина екрана: ${savedInfo.screenWidth}</p>
    <p>Висота екрана: ${savedInfo.screenHeight}</p>
`;

// Отримання відгуків із сервера
fetch("https://jsonplaceholder.typicode.com/posts/6/comments")
    .then(response => {
        if (!response.ok) {
            throw new Error("Помилка отримання даних");
        }
        return response.json();
    })
    .then(comments => {
        const reviews = document.getElementById("reviews");

        reviews.innerHTML = "";

        comments.forEach(comment => {
            const card = document.createElement("div");

            const name = document.createElement("h3");
            name.textContent = comment.name;

            const email = document.createElement("p");
            email.textContent = comment.email;

            const body = document.createElement("p");
            body.textContent = comment.body;

            card.append(name, email, body);
            reviews.appendChild(card);
        });
    })
    .catch(error => {
        console.error("Помилка:", error);

        document.getElementById("reviews").textContent =
            "Не вдалося завантажити відгуки.";
    });

// Модальне вікно зворотного зв'язку

const contactModal = document.getElementById("contactModal");
const closeModal = document.getElementById("closeModal");

// Відкриваємо вікно через 1 хвилину
setTimeout(() => {
    contactModal.style.display = "flex";
}, 3000);

// Закриваємо вікно
closeModal.addEventListener("click", () => {
    contactModal.style.display = "none";
});

// Перемикання теми

const themeButton = document.getElementById("themeButton");

// Автоматичне визначення теми за часом
const currentHour = new Date().getHours();

if (currentHour >= 7 && currentHour < 21) {
    document.body.classList.remove("dark-mode");
} else {
    document.body.classList.add("dark-mode");
}

// Ручне перемикання теми
themeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});
