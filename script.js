const tours = [
  {
    id: 1,
    title: "Ысык-Көлдүн жээги",
    category: "lake",
    label: "Көл",
    duration: "2 күн",
    price: 6500,
    description: "Көк көл, алтын кум жана кооз көрүнүш.",
    image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 2,
    title: "Ала-Арча улуттук паркы",
    category: "mountain",
    label: "Тоолор",
    duration: "1 күн",
    price: 2800,
    description: "Таза аба жана бийик тоолор.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 3,
    title: "Соң-Көлдүн көчмөн дүйнөсү",
    category: "culture",
    label: "Маданият",
    duration: "3 күн",
    price: 9200,
    description: "Боз үйдө түнөп, көчмөн маданият менен тааныш.",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 4,
    title: "Жети-Өгүздүн аскалары",
    category: "mountain",
    label: "Тоолор",
    duration: "2 күн",
    price: 5900,
    description: "Кызыл аскалар жана карагайлуу токой.",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 5,
    title: "Караколдун даамдары",
    category: "culture",
    label: "Маданият",
    duration: "1 күн",
    price: 3500,
    description: "Шаардын тарыхы жана жергиликтүү ашкана.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 6,
    title: "Көлдүн булуңдары",
    category: "lake",
    label: "Көл",
    duration: "1 күн",
    price: 4200,
    description: "Жашыруун жээктерде эс алуу.",
    image: "https://images.unsplash.com/photo-1473116763249-2a3db6d8c2c9?auto=format&fit=crop&w=900&q=80"
  }
];

const tourList = document.querySelector("#tourList");
const savedCount = document.querySelector("#savedCount");
const filterButtons = document.querySelectorAll(".filter-btn");
const contactForm = document.querySelector("#contactForm");
const formMessage = document.querySelector("#formMessage");
const toastMessage = document.querySelector("#toastMessage");

let activeFilter = "all";
let toastTimer;

function getFavorites() {
  return JSON.parse(localStorage.getItem("nomadFavorites")) || [];
}

function renderTours() {
  const filteredTours = tours.filter(tour => {
    return activeFilter === "all" || tour.category === activeFilter;
  });

  const favorites = getFavorites();

  tourList.innerHTML = filteredTours.map(tour => {
    const isSaved = favorites.includes(tour.id);

    return `
      <div class="col-md-6 col-lg-4">
        <article class="tour-card">
          <div class="tour-image"
            style="background-image: url('${tour.image}')">

            <span class="tour-tag">${tour.label}</span>

            <button class="favorite-btn ${isSaved ? "saved" : ""}"
              data-favorite="${tour.id}" type="button">
              ${isSaved ? "♥️" : "♡"}
            </button>
          </div>

          <div class="tour-body">
            <div class="tour-meta">
              <span>${tour.duration}</span>
              <span>★ 4.9</span>
            </div>

            <h3>${tour.title}</h3>
            <p>${tour.description}</p>

            <div class="tour-bottom">
              <div class="tour-price">
                ${tour.price.toLocaleString()} сом
              </div>

              <button class="tour-book"
                data-book="${tour.id}" type="button">
                Тандоо ↗️
              </button>
            </div>
          </div>
        </article>
      </div>
    `;
  }).join("");

  savedCount.textContent = `Сакталган турлар: ${favorites.length}`;
}
function showToast(message) {
  toastMessage.textContent = message;
  toastMessage.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toastMessage.classList.remove("show");
  }, 3000);
}

tourList.addEventListener("click", event => {
  const favoriteButton = event.target.closest("[data-favorite]");
  const bookButton = event.target.closest("[data-book]");

  if (favoriteButton) {
    const id = Number(favoriteButton.dataset.favorite);
    let favorites = getFavorites();

    if (favorites.includes(id)) {
      favorites = favorites.filter(item => item !== id);
    } else {
      favorites.push(id);
    }

    localStorage.setItem("nomadFavorites", JSON.stringify(favorites));
    renderTours();
    showToast("Сакталган турлар жаңыртылды");
  }

  if (bookButton) {
    const id = Number(bookButton.dataset.book);

    const selectedTour = tours.find(tour => tour.id === id);

    document.querySelector("#message").value =
      `${selectedTour.title} туру тууралуу маалымат алгым келет.`;

    document.querySelector("#contact").scrollIntoView({
      behavior: "smooth"
    });

    showToast("Тур формага кошулду");
  }
});

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));

    button.classList.add("active");
    activeFilter = button.dataset.filter;

    renderTours();
  });
});

contactForm.addEventListener("submit", event => {
  event.preventDefault();

  const name = document.querySelector("#name").value.trim();
  const email = document.querySelector("#email").value.trim();
  const message = document.querySelector("#message").value.trim();

  if (name.length < 2 || !email.includes("@") || message.length < 5) {
    formMessage.textContent =
      "Ката! Бардык талааларды туура толтуруңуз.";

    formMessage.className = "form-message error";
    return;
  }

  const contactData = {
    name: name,
    email: email,
    message: message,
    date: new Date().toISOString()
  };
  localStorage.setItem("nomadContact", JSON.stringify(contactData));

  formMessage.textContent =
    `Рахмат, ${name}! Маалыматыңыз сакталды.`;

  formMessage.className = "form-message success";

  contactForm.reset();
});

document.querySelector("#year").textContent = new Date().getFullYear();

setTimeout(() => {
  showToast("Кийинки саякатыңды планда!");
}, 8000);
renderTours();