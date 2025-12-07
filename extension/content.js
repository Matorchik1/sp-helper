// content.js
(async () => {
  const btnWork = document.createElement("button");
  btnWork.textContent = "🛠";
  btnWork.classList.add("helper-btn");
  document.body.appendChild(btnWork);

  const overlay = document.createElement("div");
  overlay.id = "overlay";
  document.body.appendChild(overlay);

  const modal = document.createElement("div");
  modal.classList.add("helper-panel");
  modal.innerHTML = "<h3>Оберіть зміну</h3>";
  document.body.appendChild(modal);

  const dutiesContainer = document.createElement("div");
  dutiesContainer.id = "duties-container";
  document.body.appendChild(dutiesContainer);

  const shifts = [
    { key: "DC2", label: "DC2", action: dc2Action },
    { key: "DC3", label: "DC3", action: dc3Action },
    { key: "DCE", label: "DCE", action: dceAction },
    { key: "NC", label: "NC", action: ncAction },
    { key: "NE", label: "NE", action: neAction },
    { key: "N", label: "N Чат", action: chatAction }
  ];

  // Універсальний метод для очищення UI чату
  function clearChatUI() {
    const ids = [
      "btn-tags",
      "btn-templates",
      "btn-remove-chat",
      "tag-panel",
      "tpl-panel"
    ];
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.remove();
    });
  }

  // Відображення вибраної зміни з chrome.storage
  chrome.storage.local.get("selectedShift", ({ selectedShift }) => {
    if (selectedShift) {
      const shift = shifts.find(s => s.key === selectedShift);
      if (shift) {
        if (shift.key !== "N") clearChatUI();
        shift.action(dutiesContainer);
      }
    }
  });

  shifts.forEach(shift => {
    const btn = document.createElement("button");
    btn.textContent = shift.label;

    btn.addEventListener("click", () => {
      chrome.storage.local.get("selectedShift", ({ selectedShift }) => {
        if (selectedShift === shift.key) {
          // якщо ця ж зміна вже вибрана → видаляємо
          chrome.storage.local.remove("selectedShift", () => {
            dutiesContainer.innerHTML = "";
            if (shift.key === "N") clearChatUI();
            console.log(`Зміна ${shift.key} знята`);
          });
        } else {
          // зберігаємо нову вибрану зміну
          chrome.storage.local.set({ selectedShift: shift.key }, () => {
            dutiesContainer.innerHTML = "";
            clearChatUI(); // прибираємо кнопки/панелі чату, якщо були
            shift.action(dutiesContainer);
            console.log(`Зміна ${shift.key} вибрана`);
          });
        }
      });
    });

    modal.appendChild(btn);
  });

  function toggleModal(show) {
    modal.style.display = show ? "block" : "none";
    overlay.style.display = show ? "block" : "none";
  }

  btnWork.addEventListener("click", () => toggleModal(true));
  overlay.addEventListener("click", () => toggleModal(false));
})();
