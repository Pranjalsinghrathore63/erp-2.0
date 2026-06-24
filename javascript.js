// LIVE DATE & TIME

const adminBox = document.querySelector(".admin");

function updateTime() {
  const now = new Date();

  const options = {
    weekday: "long",
    year: "numeric",
    month: "short",
    day: "numeric"
  };

  const date = now.toLocaleDateString("en-US", options);
  const time = now.toLocaleTimeString();

  adminBox.innerHTML = `
    ERP Plus Admin
    <br>
    <small>${date} | ${time}</small>
  `;
}

setInterval(updateTime, 1000);
updateTime();


// SIDEBAR ACTIVE MENU

const menuItems = document.querySelectorAll(".sidebar li");

menuItems.forEach(item => {

  item.addEventListener("click", () => {

    menuItems.forEach(el => {
      el.classList.remove("active");
    });

    item.classList.add("active");

  });

});


// SEARCH FUNCTION

const searchInput = document.querySelector(".topbar input");

searchInput.addEventListener("keyup", function () {

  let filter = this.value.toLowerCase();

  menuItems.forEach(item => {

    const text = item.textContent.toLowerCase();

    if (text.includes(filter)) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }

  });

});


// CARD ANIMATION

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

  card.addEventListener("mouseenter", () => {

    card.style.transform = "translateY(-8px)";
    card.style.transition = ".3s";

  });

  card.addEventListener("mouseleave", () => {

    card.style.transform = "translateY(0px)";

  });

});


// COUNTER ANIMATION

function animateValue(element, start, end, duration) {

  let startTimestamp = null;

  const step = (timestamp) => {

    if (!startTimestamp) startTimestamp = timestamp;

    const progress = Math.min(
      (timestamp - startTimestamp) / duration,
      1
    );

    element.innerHTML =
      "₹" + Math.floor(progress * (end - start) + start).toLocaleString();

    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };

  window.requestAnimationFrame(step);
}

const revenueCard = document.querySelector(".blue h2");

animateValue(
  revenueCard,
  0,
  6012147,
  2500
);


// MOBILE MENU BUTTON

const sidebar = document.querySelector(".sidebar");

const mobileBtn = document.createElement("button");

mobileBtn.innerHTML = "☰";
mobileBtn.classList.add("menu-btn");

document.body.appendChild(mobileBtn);

mobileBtn.addEventListener("click", () => {

  sidebar.classList.toggle("show-sidebar");

});