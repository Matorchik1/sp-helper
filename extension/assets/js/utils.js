// utils.js
// --- Вспомогательные функции ---
function createDuty(text) {
  const div = document.createElement("div");
  div.textContent = `• ${text}`;
  return div;
}


async function fetchJSON(url, options = {}) {
  const res = await fetch(url, options);
  if (!res.ok) throw new Error(`Fetch error: ${res.status}`);
  return res.json();
}

async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    // showCopiedNotification();
  } catch (err) {
    console.error("Clipboard copy error:", err);
  }
}

function showCopiedNotification() {
  const notif = document.createElement("div");
  notif.textContent = "Скопійовано!";
  notif.classList.add("copied-notification");
  document.body.appendChild(notif);
  setTimeout(() => notif.remove(), 1500);
}

function makeDraggable(container, header) {
  let isDragging = false, offsetX = 0, offsetY = 0;
  header.addEventListener("mousedown", e => {
    isDragging = true;
    offsetX = e.clientX - container.offsetLeft;
    offsetY = e.clientY - container.offsetTop;
  });
  document.addEventListener("mousemove", e => {
    if (isDragging) {
      container.style.left = `${e.clientX - offsetX}px`;
      container.style.top = `${e.clientY - offsetY}px`;
    }
  });
  document.addEventListener("mouseup", () => (isDragging = false));
}

function formatDateWithO(dateTimeStr) {
  // Припускаємо формат: DD.MM.YYYY HH:MM:SS
  const parts = dateTimeStr.split(" ");
  if (parts.length === 2) {
    return `${parts[0]} о ${parts[1]}`;
  }
  return dateTimeStr;
}
