let views = localStorage.getItem("funds_views");

if (views === null) {
    views = 0;
}

views++;

localStorage.setItem("funds_views", views);

const viewCounter = document.getElementById("views");

if (viewCounter) {
    viewCounter.textContent = Number(views).toLocaleString();
}