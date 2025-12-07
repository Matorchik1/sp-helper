const toggleBtn = document.getElementById("toggleTags");
const tagList = document.getElementById("tagList");

toggleBtn.addEventListener("click", async () => {
  if (tagList.style.display === "none") {
    tagList.style.display = "block";
    loadTags();
  } else {
    tagList.style.display = "none";
  }
});

async function loadTags() {
  tagList.innerHTML = "Завантаження...";

  try {
    // ⚡️ Твій бекенд
    const res = await fetch("http://localhost:5001/api/hashtags");
    const tags = await res.json();

    tagList.innerHTML = "";

    tags.forEach(tag => {
      const btn = document.createElement("button");
      btn.textContent = `${tag.hashtag}`;
      btn.title = tag.description || "";
      btn.onclick = () => insertTag(tag.hashtag);
      tagList.appendChild(btn);
    });

  } catch (err) {
    tagList.innerHTML = "Помилка завантаження тегів";
    console.error(err);
  }
}

function insertTag(tag) {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const tabId = tabs[0].id;

    chrome.scripting.executeScript({
      target: { tabId },
      func: (tag) => {
        const active = document.activeElement;
        if (active && (active.tagName === "INPUT" || active.tagName === "TEXTAREA")) {
          const start = active.selectionStart;
          const end = active.selectionEnd;
          active.setRangeText(tag, start, end, "end");
        }
      },
      args: [tag]
    });

    // копіювання в буфер
    navigator.clipboard.writeText(tag);
  });
}
