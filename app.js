const toast = document.querySelector("#toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

const today = new Date();
document.querySelector("#today-date").textContent = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric",
}).format(today).toUpperCase();

const hour = today.getHours();
document.querySelector("#greeting").textContent =
  hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

for (const dateCard of document.querySelectorAll(".event-date")) {
  const date = new Date();
  date.setDate(date.getDate() + Number(dateCard.dataset.dayOffset));
  dateCard.querySelector(".event-month").textContent = new Intl.DateTimeFormat("en-US", {
    month: "short",
  }).format(date).toUpperCase();
  dateCard.querySelector(".event-day").textContent = String(date.getDate());
  dateCard.querySelector(".event-weekday").textContent = new Intl.DateTimeFormat("en-US", {
    weekday: "short",
  }).format(date).toUpperCase();
}

const eventCards = [...document.querySelectorAll(".event-card")];
const filterButtons = [...document.querySelectorAll(".filter-chip")];
const searchInput = document.querySelector("#site-search");
let activeFilter = "all";

document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
});

function filterEvents() {
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  for (const card of eventCards) {
    const categories = card.dataset.category.split(" ");
    const searchableText = `${card.dataset.searchable} ${card.textContent}`.toLowerCase();
    const matchesFilter = activeFilter === "all" || categories.includes(activeFilter);
    const matchesSearch = !query || searchableText.includes(query);
    const isVisible = matchesFilter && matchesSearch;
    card.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  }

  document.querySelector("#events-empty").hidden = visibleCount > 0;
}

for (const button of filterButtons) {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    for (const filterButton of filterButtons) {
      const selected = filterButton === button;
      filterButton.classList.toggle("is-selected", selected);
      filterButton.setAttribute("aria-pressed", String(selected));
    }
    filterEvents();
  });
}

searchInput.addEventListener("input", filterEvents);

for (const button of document.querySelectorAll(".rsvp-button")) {
  button.addEventListener("click", () => {
    const going = button.getAttribute("aria-pressed") !== "true";
    button.setAttribute("aria-pressed", String(going));
    button.classList.toggle("is-going", going);
    button.textContent = going ? "You're interested" : "I'm interested";
    showToast(going ? "You’re on the list. See you there!" : "You’ve removed your interest.");
  });
}

for (const button of document.querySelectorAll(".join-button")) {
  button.addEventListener("click", () => {
    const joined = button.getAttribute("aria-pressed") !== "true";
    button.setAttribute("aria-pressed", String(joined));
    button.classList.toggle("is-joined", joined);
    button.textContent = joined ? "Joined" : "Join";
    const groupName = button.closest(".suggested-group").querySelector("strong").textContent;
    showToast(joined ? `You joined ${groupName}.` : `You left ${groupName}.`);
  });
}

for (const button of document.querySelectorAll(".like-button")) {
  button.addEventListener("click", () => {
    const liked = button.getAttribute("aria-pressed") !== "true";
    const count = button.querySelector(".like-count");
    const currentCount = Number(count.textContent);
    button.setAttribute("aria-pressed", String(liked));
    button.classList.toggle("is-liked", liked);
    button.querySelector('[aria-hidden="true"]').textContent = liked ? "♥" : "♡";
    count.textContent = String(currentCount + (liked ? 1 : -1));
  });
}

document.querySelector("#create-post").addEventListener("click", () => {
  showToast("Post sharing is ready to connect to your community.");
});

document.querySelector("#meet-neighbors").addEventListener("click", () => {
  showToast("Neighbor profiles are coming soon.");
});

document.querySelector("#create-group").addEventListener("click", () => {
  showToast("Group creation is coming soon.");
});

document.querySelector(".notification-button").addEventListener("click", () => {
  showToast("You're all caught up.");
});

document.querySelector(".profile-button").addEventListener("click", () => {
  showToast("Profile settings are coming soon.");
});

document.querySelector(".comment-button").addEventListener("click", () => {
  showToast("Comments are coming soon.");
});

document.querySelector(".share-button").addEventListener("click", () => {
  showToast("Post sharing is ready to connect to your community.");
});

document.querySelector(".invite-button").addEventListener("click", async () => {
  const inviteUrl = window.location.href;
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(inviteUrl);
      showToast("Neighborhood link copied. Send it to a neighbor!");
    } catch (error) {
      showToast("Copying isn’t available here. Share the page link with a neighbor.");
    }
  } else {
    showToast("Share the page link with a neighbor to invite them.");
  }
});

for (const link of document.querySelectorAll(".main-nav .nav-link")) {
  link.addEventListener("click", () => {
    document.querySelector(".main-nav .is-active")?.classList.remove("is-active");
    for (const navLink of document.querySelectorAll(".main-nav .nav-link")) {
      navLink.removeAttribute("aria-current");
    }
    link.classList.add("is-active");
    link.setAttribute("aria-current", "page");
  });
}
