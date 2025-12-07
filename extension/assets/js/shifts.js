//shifts.js
function dc2Action(dutiesContainer) {
    dutiesContainer.innerHTML = "";
    ["Виплати: актуальні + 'Обробити вранці' + вхідні", "Вхідні заявки"]
        .forEach(d => dutiesContainer.appendChild(createDuty(d)));
    console.log("DC2 активовано!");
}

function dc3Action(dutiesContainer) {
    dutiesContainer.innerHTML = "";
    ["Запит від Payment/PSP", "Запит дзвінка (пропущені)", "Вхідні заявки"]
        .forEach(d => dutiesContainer.appendChild(createDuty(d)));
    console.log("DC3 активовано!");
}

function dceAction(dutiesContainer) {
    dutiesContainer.innerHTML = "";
    ["PSP", "Gift", "Заявки команди", "KYC", "Моніторинг вхідних, пошти, заявок"]
        .forEach(d => dutiesContainer.appendChild(createDuty(d)));
    console.log("DCE активовано!");
}

function ncAction(dutiesContainer) {
    dutiesContainer.innerHTML = "";
    ["Обробка всіх заявок", "Допомога поштовика"]
        .forEach(d => dutiesContainer.appendChild(createDuty(d)));
    console.log("NC активовано!");
}

function neAction(dutiesContainer) {
    dutiesContainer.innerHTML = "";
    ["Стеження за PSP, KYC, Gift", "Обробка заявок команди"]
        .forEach(d => dutiesContainer.appendChild(createDuty(d)));
    console.log("NE активовано!");
}

// ===========================
// --- Чат дії ---
// ===========================
async function chatAction(dutiesContainer) {
    console.log("N (нічна чат) активовано!");

    function removeChatWidget() {
        const chatWidget = document.getElementById("chat-widget-container");
        if (chatWidget) chatWidget.remove();
        console.log("Chat widget видалено");
    }

    function toVocative(name) {
        if (!name) return name;
        const n = name.trim();
        const proper = n[0].toUpperCase() + n.slice(1).toLowerCase();
        const last = proper.slice(-1).toLowerCase();
        if (last === "ь" || last === "й") return proper.slice(0, -1) + "ю";
        if (last === "а") return proper.slice(0, -1) + "о";
        if (last === "я") return proper.slice(0, -1) + "є";
        if ("бвгґджзклмнпрстфхцчшщ".includes(last)) return proper + "у";
        return proper;
    }

    async function getVocativeName() {
        const el = document.querySelector(".answer span span") || document.querySelector(".answer span");
        let name = el ? el.textContent.trim() : "";
        if (!name) return "";
        const proper = name[0].toUpperCase() + name.slice(1).toLowerCase();
        try {
            const res = await fetch(`http://localhost:5001/api/names/variant/${encodeURIComponent(proper)}`);
            if (res.status === 404) {
                const voc = toVocative(proper);
                await fetch("http://localhost:5001/api/names", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ ukName: proper, ukVocative: voc, ruVariants: [] })
                });
                return voc;
            } else {
                const data = await res.json();
                return data.ukVocative;
            }
        } catch {
            return toVocative(proper);
        }
    }

    async function copyWithName(tag) {
        let finalText = tag.hashtag;
        const name = await getVocativeName();

        // Якщо це шаблон (не починається з "#")
        if (!finalText.startsWith("#")) {
            if (name) {
                // замінюємо тільки слово ІМ'Я (капсом), навіть якщо після нього йде кома, крапка або пробіл
                finalText = finalText.replace(/ІМ['’]Я(?=[\s,.:;!?]|$)/g, name);
            }
        }


        // Якщо це тег, де дозволено додавати ім’я
        else if (tag.useName && name) {
            finalText = `${name}, ${finalText}`;
        }

        copyToClipboard(finalText);

    }

    function parseDateTime(str) {
        // str: "19.09.2025 13:50:16"
        const [datePart, timePart] = str.split(" ");
        const [day, month, year] = datePart.split(".").map(Number);
        const [hours, minutes, seconds] = timePart.split(":").map(Number);
        return new Date(year, month - 1, day, hours, minutes, seconds);
    }

    function declOfNum(number, titles) {
        // titles: ["гривня", "гривні", "гривень"]
        const cases = [2, 0, 1, 1, 1, 2];
        return titles[(number % 100 > 4 && number % 100 < 20) ? 2 : cases[(number % 10 < 5) ? number % 10 : 5]];
    }

    function formatDateTimeAt(date) {
        const dd = String(date.getDate()).padStart(2, "0");
        const mm = String(date.getMonth() + 1).padStart(2, "0");
        const yyyy = date.getFullYear();
        const hh = String(date.getHours()).padStart(2, "0");
        const min = String(date.getMinutes()).padStart(2, "0");
        const ss = String(date.getSeconds()).padStart(2, "0");
        return `${dd}.${mm}.${yyyy} о ${hh}:${min}:${ss}`;
    }

    function formatDateTimeAfter(date) {
        const dd = String(date.getDate()).padStart(2, "0");
        const mm = String(date.getMonth() + 1).padStart(2, "0");
        const yyyy = date.getFullYear();
        const hh = String(date.getHours()).padStart(2, "0");
        const min = String(date.getMinutes()).padStart(2, "0");
        const ss = String(date.getSeconds()).padStart(2, "0");
        return `${dd}.${mm}.${yyyy} після ${hh}:${min}:${ss}`;
    }

    function declOfNumFreeTickets(num) {
        const n = Math.abs(num) % 100;
        const n1 = n % 10;
        if (n > 10 && n < 20) return `${num} безкоштовними шансами`;
        if (n1 > 1 && n1 < 5) return `${num} безкоштовними шансами`;
        if (n1 === 1) return `${num} безкоштовним шансом`;
        return `${num} безкоштовними шансами`;
    }

    async function extractLimitInfo() {
        const row = document.querySelector(".tab .el-table__body tr.el-table__row");
        if (!row) return null;

        const dateSetText = row.querySelector(".el-table_1_column_1 .time-zone-date")?.textContent.trim();
        const periodText = row.querySelector(".el-table_1_column_2 .time-zone-date")?.textContent.trim();
        const totalLimitText = row.querySelector(".el-table_1_column_3 p:nth-child(1) span")?.textContent.trim();
        const spentText = row.querySelector(".el-table_1_column_3 p:nth-child(2) span")?.textContent.trim();
        const remainingText = row.querySelector(".el-table_1_column_3 p:nth-child(3) span")?.textContent.trim();
        const statusTextEl = row.querySelector(".el-table_1_column_4 .time-zone-date")?.textContent.trim();
        const nextChangeText = row.querySelector(".el-table_1_column_5 .time-zone-date")?.textContent.trim();

        if (!dateSetText || !periodText || !totalLimitText || !remainingText || !statusTextEl || !nextChangeText) return null;

        const dateSet = parseDateTime(dateSetText);
        const periodParts = periodText.split(" ");
        const periodValue = parseInt(periodParts[0]);
        const periodUnit = periodParts[1].toLowerCase(); // days, hours, minutes
        const totalLimit = parseFloat(totalLimitText.replace(/[^\d.]/g, ""));
        const remaining = parseFloat(remainingText.replace(/[^\d.]/g, ""));
        const statusDate = parseDateTime(statusTextEl);
        const nextChange = parseDateTime(nextChangeText);

        // Обчислюємо дату оновлення
        const updateDate = new Date(statusDate.getTime());
        if (periodUnit.includes("day")) updateDate.setDate(updateDate.getDate() + periodValue);
        else if (periodUnit.includes("hour")) updateDate.setHours(updateDate.getHours() + periodValue);
        else if (periodUnit.includes("minute")) updateDate.setMinutes(updateDate.getMinutes() + periodValue);

        const statusMessage = remaining <= 0 ? "Ви вже досягли його" : "У Вас ще залишилось";

        // Визначаємо текст для блоку про зміну ліміту
        let limitChangeText = "";
        const now = new Date();
        if (nextChange <= now) {
            limitChangeText = `\n\nВи можете змінити ліміт витрат у розділі "Ліміти": https://supergra.ua/uk/player/limits \n\nДля цього оберіть період та вкажіть суму нового ліміту. Після чого натисніть внизу сторінки "Зберегти". \n\nНаступна зміна буде доступною через 30 днів, дата зміни буде вказана у цьому ж розділі.`;
        } else {
            limitChangeText = `⚠️ За Постановою КМУ №566, змінити ліміт витрат Ви зможете не раніше, ніж через 30 днів після встановлення або його останньої зміни, тобто ${formatDateTimeAfter(nextChange)}.`;
        }

        const template =
            `📆 ${formatDateTimeAt(dateSet)}, Ви встановили ліміт витрат на ${periodValue} ${declOfNum(periodValue, ["день", "дні", "днів"])} – у розмірі ${totalLimit} ${declOfNum(Math.floor(totalLimit), ["гривня", "гривні", "гривень"])}.💰

🪙 ${statusMessage} ${remaining} ${declOfNum(Math.floor(remaining), ["гривня", "гривні", "гривень"])}.
🔄 Ліміт гри оновиться ${formatDateTimeAfter(updateDate)}.
${limitChangeText}`;

        return template;
    }


    function generateLotteryMessage() {
        const table = document.querySelector('.activity-table.table-lotteries table.el-table__body');
        if (!table) return null;

        const rows = table.querySelectorAll('tbody tr');
        if (!rows.length) return null;

        const lotteries = [];

        rows.forEach(row => {
            const cells = row.querySelectorAll('td');
            if (cells.length < 10) return;

            const nameText = cells[0].textContent.trim();             // Назва (наприклад, "40 000 FS")
            const tickets = parseInt(cells[3].textContent.trim().replace(/\s/g, "")) || 0; // Кількість квитків
            const qualified = cells[4]?.textContent.trim() === "Так"; // Чи бере участь
            const levelLottery = cells[7]?.textContent.trim() === "Так"; // Рівнева лотерея (додаткова ознака)

            if (!qualified || tickets === 0) return;

            let type = "";
            if (nameText.includes("30 000")) type = "Дня";
            //else if (nameText.includes("40 000")) type = "Дня"; // новий денний
            else if (nameText.includes("75 000")) type = "Тижня";
            //else if (nameText.includes("150 000")) type = "Місяця";

            lotteries.push({ type, tickets, levelLottery });
        });

        if (!lotteries.length) return null;

        // Формуємо текст повідомлення
        let message = "До речі, бачу, що Ви приймаєте участь у ";
        message += lotteries
            .map(l => `Розіграші ${l.type} з ${declOfNumFreeTickets(l.tickets)}`)
            .join(" та у ");
        message += ", тому у Вас є можливість виграти:\n\n";
        message += " 🏆 матеріальні призи,\n 🎰 фріспіни,\n ⭐️ бали для Super-Лідерборду.";

        // Якщо є хоча б одна рівнева лотерея — додай примітку

        message += "\n\nНехай удача буде на Вашому боці! ✨ ✊🏼";

        return message;
    }

    // --- кнопки тегів, шаблонів та видалення чату лайвчата ---
    const btnTags = document.createElement("button");
    btnTags.id = "btn-tags";
    btnTags.classList.add("helper-btn", "danger");
    btnTags.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M278.7 64.7C296 68.4 307 85.4 303.3 102.7L284.2 192L410.7 192L432.7 89.3C436.4 72 453.4 61 470.7 64.7C488 68.4 499 85.4 495.3 102.7L476.2 192L544 192C561.7 192 576 206.3 576 224C576 241.7 561.7 256 544 256L462.4 256L435 384L502.8 384C520.5 384 534.8 398.3 534.8 416C534.8 433.7 520.5 448 502.8 448L421.2 448L399.2 550.7C395.5 568 378.5 579 361.2 575.3C343.9 571.6 332.9 554.6 336.6 537.3L355.7 448L229.2 448L207.2 550.7C203.5 568 186.5 579 169.2 575.3C151.9 571.6 140.9 554.6 144.6 537.3L163.8 448L96 448C78.3 448 64 433.7 64 416C64 398.3 78.3 384 96 384L177.6 384L205 256L137.2 256C119.5 256 105.2 241.7 105.2 224C105.2 206.3 119.5 192 137.2 192L218.8 192L240.8 89.3C244.4 72 261.4 61 278.7 64.7zM270.4 256L243 384L369.5 384L396.9 256L270.4 256z"/></svg>`; // працює
    document.body.appendChild(btnTags);

    const btnTemplates = document.createElement("button");
    btnTemplates.id = "btn-templates";
    btnTemplates.classList.add("helper-btn", "danger");
    btnTemplates.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M104 112C90.7 112 80 122.7 80 136L80 184C80 197.3 90.7 208 104 208L152 208C165.3 208 176 197.3 176 184L176 136C176 122.7 165.3 112 152 112L104 112zM256 128C238.3 128 224 142.3 224 160C224 177.7 238.3 192 256 192L544 192C561.7 192 576 177.7 576 160C576 142.3 561.7 128 544 128L256 128zM256 288C238.3 288 224 302.3 224 320C224 337.7 238.3 352 256 352L544 352C561.7 352 576 337.7 576 320C576 302.3 561.7 288 544 288L256 288zM256 448C238.3 448 224 462.3 224 480C224 497.7 238.3 512 256 512L544 512C561.7 512 576 497.7 576 480C576 462.3 561.7 448 544 448L256 448zM80 296L80 344C80 357.3 90.7 368 104 368L152 368C165.3 368 176 357.3 176 344L176 296C176 282.7 165.3 272 152 272L104 272C90.7 272 80 282.7 80 296zM104 432C90.7 432 80 442.7 80 456L80 504C80 517.3 90.7 528 104 528L152 528C165.3 528 176 517.3 176 504L176 456C176 442.7 165.3 432 152 432L104 432z"/></svg>`; // змінено на solid
    document.body.appendChild(btnTemplates);

    const btnRemoveChat = document.createElement("button");
    btnRemoveChat.id = "btn-remove-chat";
    btnRemoveChat.classList.add("helper-btn", "danger");
    btnRemoveChat.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M232.7 69.9L224 96L128 96C110.3 96 96 110.3 96 128C96 145.7 110.3 160 128 160L512 160C529.7 160 544 145.7 544 128C544 110.3 529.7 96 512 96L416 96L407.3 69.9C402.9 56.8 390.7 48 376.9 48L263.1 48C249.3 48 237.1 56.8 232.7 69.9zM512 208L128 208L149.1 531.1C150.7 556.4 171.7 576 197 576L443 576C468.3 576 489.3 556.4 490.9 531.1L512 208z"/></svg>`;
    document.body.appendChild(btnRemoveChat);

    // --- кнопка копіювання шаблону ліміту ---
    const btnCopyLimit = document.createElement("button");
    btnCopyLimit.id = "btn-copy-limit";
    btnCopyLimit.classList.add("helper-btn", "danger");
    btnCopyLimit.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M502.6 70.63l-60.25-60.25C437.4 4.875 426.9 0 416 0H128C92.65 0 64 28.65 64 64v384c0 35.35 28.65 64 64 64h256c35.35 0 64-28.65 64-64V96C480 85.12 475.1 74.63 466.9 65.37zM416 448c0 17.64-14.36 32-32 32H128c-17.64 0-32-14.36-32-32V64c0-17.64 14.36-32 32-32h256v96c0 17.64 14.36 32 32 32H416V448z"/></svg>`;
    document.body.appendChild(btnCopyLimit);

    // --- кнопка копіювання шаблону лотерей ---
    const btnCopyLotteries = document.createElement("button");
    btnCopyLotteries.id = "btn-copy-lotteries";
    btnCopyLotteries.classList.add("helper-btn", "danger");
    btnCopyLotteries.textContent = "📋";
    document.body.appendChild(btnCopyLotteries);

    // --- кнопка автооновлення ---
    const btnAutoRefresh = document.createElement("button");
    btnAutoRefresh.id = "btn-auto-refresh";
    btnAutoRefresh.classList.add("helper-btn", "danger");
    btnAutoRefresh.textContent = "🔄";
    document.body.appendChild(btnAutoRefresh);

    const btnAutoClick = document.createElement("button");
    btnAutoClick.id = "btn-auto-click";
    btnAutoClick.classList.add("helper-btn", "danger");
    btnAutoClick.textContent = "⚙️";
    document.body.appendChild(btnAutoClick);

    // --- Таймер зворотного відліку ---
    const autoClickTimer = document.createElement("span");
    autoClickTimer.id = "auto-click-timer";
    autoClickTimer.style.cssText = `
        margin-left: 8px;
        position: fixed;
        bottom: 0px;
        font-size: 13px;
        color: #00c853;
        font-weight: bold;
        display: none;
    `;
    btnAutoClick.insertAdjacentElement("afterend", autoClickTimer);

    // --- панелі ---
    const tagPanel = document.createElement("div");
    tagPanel.id = "tag-panel";
    tagPanel.classList.add("helper-panel");
    tagPanel.innerHTML = `<div class="helper-header">#Теги</div><div id="tag-list"></div>`;
    document.body.appendChild(tagPanel);
    makeDraggable(tagPanel, tagPanel.querySelector(".helper-header"));

    // --- Додаємо кнопку замочка ---
    const lockBtn = document.createElement("button");
    lockBtn.id = "btn-lock-tags";
    lockBtn.classList.add("helper-lock-btn");
    lockBtn.innerHTML = "🔓"; // спочатку розблоковано
    tagPanel.querySelector(".helper-header").appendChild(lockBtn);

    let isTagPanelLocked = false;
    let lockedWidth = null;
    let lockedHeight = null;

    lockBtn.addEventListener("click", () => {
        const panel = tagPanel;
        if (!isTagPanelLocked) {
            // Фіксуємо поточні розміри
            lockedWidth = panel.offsetWidth;
            lockedHeight = panel.offsetHeight;
            panel.style.width = `${lockedWidth}px`;
            panel.style.height = `${lockedHeight}px`;
            panel.style.resize = "none"; // забороняємо зміну
            lockBtn.innerHTML = "🔒";
            isTagPanelLocked = true;
            console.log("✅ Розмір панелі тегів зафіксовано");
        } else {
            // Знімаємо фіксацію
            panel.style.width = "";
            panel.style.height = "";
            panel.style.resize = "both";
            lockBtn.innerHTML = "🔓";
            isTagPanelLocked = false;
            console.log("🔓 Фіксацію панелі тегів знято");
        }
    });


    const tplPanel = document.createElement("div");
    tplPanel.id = "tpl-panel";
    tplPanel.classList.add("helper-panel");
    tplPanel.innerHTML = `<div class="helper-header">📑 Шаблони</div><div id="tpl-list"></div>`;
    document.body.appendChild(tplPanel);
    makeDraggable(tplPanel, tplPanel.querySelector(".helper-header"));

    // --- кнопка фільтру таблиці за датою ---
    const btnFilterToday = document.createElement("button");
    btnFilterToday.id = "btn-filter-today";
    btnFilterToday.classList.add("helper-btn", "danger");
    btnFilterToday.innerHTML = "📆";
    document.body.appendChild(btnFilterToday);

    // --- кнопка перевірки статусу виплати ---
    const btnCheckPayment = document.createElement("button");
    btnCheckPayment.id = "btn-check-payment";
    btnCheckPayment.classList.add("helper-btn", "danger");
    btnCheckPayment.textContent = "💰";
    document.body.appendChild(btnCheckPayment);

    // --- кнопка перевірки статусу виплати ---
    const btnCheckReject = document.createElement("button");
    btnCheckReject.id = "btn-check-reject";
    btnCheckReject.classList.add("helper-btn", "danger");
    btnCheckReject.textContent = "💸";
    document.body.appendChild(btnCheckReject);

    // --- кнопка перевірки статусу виплати ---
    const btnMultiAccount = document.createElement("button");
    btnMultiAccount.id = "btn-multi-account";
    btnMultiAccount.classList.add("helper-btn", "danger");
    btnMultiAccount.textContent = "📧";
    document.body.appendChild(btnMultiAccount);



    // --- завантаження ---
    async function loadTags(list) {
        list.textContent = "Loading...";

        try {
            const tags = await fetchJSON("http://localhost:5001/api/hashtags");
            list.innerHTML = "";

            if (!tags.length) {
                list.textContent = "No tags found";
                return;
            }

            // --- Стиль контейнера ---
            list.style.display = "block";
            list.style.maxHeight = "50vh";
            list.style.width = "30vw";
            list.style.overflowY = "auto";
            list.style.border = "1px solid #ccc";
            list.style.borderRadius = "6px";
            list.style.padding = "4px";

            // 🔍 Поле поиска
            const search = document.createElement("input");
            search.type = "text";
            search.placeholder = "🔍 Пошук по тегам або групі...";
            search.style.width = "95%";
            search.style.margin = "6px";
            search.style.padding = "6px";
            search.style.borderRadius = "4px";
            search.style.border = "1px solid #aaa";
            list.appendChild(search);

            // Контейнер для результатов
            const results = document.createElement("div");
            list.appendChild(results);

            function render(filter = "") {
                results.innerHTML = "";
                const lower = filter.toLowerCase();

                // --- групуємо по group з урахуванням фільтра ---
                const grouped = {};
                tags.forEach(tag => {
                    const grp = tag.group || "Без групи";

                    const fullText = `
                    ${tag.hashtag}
                    ${tag.displayName || ""}
                    ${tag.description || ""}
                    ${grp}
                `.toLowerCase();

                    if (!fullText.includes(lower)) return;

                    if (!grouped[grp]) grouped[grp] = [];
                    grouped[grp].push(tag);
                });

                // Якщо не знайдено нічого
                if (Object.keys(grouped).length === 0) {
                    results.textContent = "Нічого не знайдено";
                    return;
                }

                // --- Рендер груп ---
                Object.entries(grouped).forEach(([grpName, items]) => {
                    const groupContainer = document.createElement("div");
                    groupContainer.style.display = "block";
                    groupContainer.style.marginBottom = "8px";
                    groupContainer.style.borderBottom = "1px solid #ddd";
                    groupContainer.style.paddingBottom = "4px";

                    const header = document.createElement("div");
                    header.classList.add("tag-group-header");
                    header.textContent = `${grpName} (${items.length})`;
                    header.style.fontWeight = "bold";
                    header.style.cursor = "pointer";
                    header.style.userSelect = "none";
                    header.style.padding = "4px";

                    const container = document.createElement("div");
                    container.style.display = "flex";
                    container.style.flexDirection = "row";
                    container.style.flexWrap = "wrap";
                    container.style.marginTop = "4px";
                    container.style.width = "100%";

                    items.forEach(tag => {
                        const btn = document.createElement("button");
                        btn.textContent = tag.displayName || tag.hashtag;
                        btn.title = tag.description || "";
                        btn.style.background = tag.background || "#f0f0f0";
                        btn.style.color = "#000";
                        btn.style.border = "1px solid #ccc";
                        btn.style.margin = "2px";
                        btn.style.padding = "6px 10px";
                        btn.style.borderRadius = "6px";
                        btn.style.cursor = "pointer";
                        btn.style.flex = "0 0 auto";
                        btn.addEventListener("click", () => copyWithName(tag));

                        container.appendChild(btn);
                    });

                    header.addEventListener("click", () => {
                        container.style.display =
                            container.style.display === "none" ? "flex" : "none";
                    });

                    groupContainer.appendChild(header);
                    groupContainer.appendChild(container);
                    results.appendChild(groupContainer);
                });
            }

            // Первоначальный рендер
            render();

            // Поиск
            search.addEventListener("input", e => render(e.target.value));

        } catch {
            list.textContent = "Error loading tags";
        }
    }

    async function loadEventsWithSteps(list) {
        list.innerHTML = "Loading...";
        try {
            const events = await fetchJSON("http://localhost:5001/api/events");
            const actions = await fetchJSON("http://localhost:5001/api/eventActions");
            list.innerHTML = "";

            const searchBox = document.createElement("input");
            searchBox.type = "text";
            searchBox.placeholder = "🔍 Пошук подій...";
            searchBox.classList.add("search-box");
            searchBox.style.width = "100%";
            searchBox.style.padding = "8px";
            searchBox.style.marginBottom = "10px";
            searchBox.style.border = "1px solid #ccc";
            searchBox.style.borderRadius = "4px";
            list.appendChild(searchBox);

            const resultsContainer = document.createElement("div");
            list.appendChild(resultsContainer);

            function copyToClipboard(text) {
                navigator.clipboard.writeText(text).then(() => {
                    alert("Крок скопійовано!");
                });
            }

            function renderFiltered(filter = "") {
                resultsContainer.innerHTML = "";

                const filtered = events.filter(ev => {
                    const text = `${ev.name} ${ev.description || ""} ${(ev.tags || []).join(" ")}`.toLowerCase();
                    return text.includes(filter.toLowerCase());
                });

                const grouped = {};
                filtered.forEach(ev => {
                    const groupName = ev.group?.name || "Без групи";
                    if (!grouped[groupName]) grouped[groupName] = [];
                    grouped[groupName].push(ev);
                });

                Object.entries(grouped).forEach(([groupName, items]) => {
                    // Заголовок групи
                    const groupHeader = document.createElement("div");
                    groupHeader.textContent = `${groupName} (${items.length})`;
                    groupHeader.style.fontWeight = "bold";
                    groupHeader.style.cursor = "pointer";
                    groupHeader.style.marginTop = "10px";
                    groupHeader.style.background = "#f0f0f0";
                    groupHeader.style.padding = "5px 10px";
                    groupHeader.style.borderRadius = "4px";

                    const groupItems = document.createElement("div");
                    groupItems.style.marginLeft = "10px";

                    items.forEach(ev => {
                        const eventDiv = document.createElement("div");
                        eventDiv.style.border = "1px solid #ddd";
                        eventDiv.style.borderRadius = "4px";
                        eventDiv.style.padding = "8px";
                        eventDiv.style.margin = "5px 0";
                        eventDiv.style.background = "#fff";
                        eventDiv.style.cursor = "pointer";

                        const eventTitle = document.createElement("div");
                        eventTitle.textContent = ev.name;
                        eventTitle.style.fontWeight = "bold";
                        eventDiv.appendChild(eventTitle);

                        if (ev.description) {
                            const desc = document.createElement("div");
                            desc.textContent = ev.description;
                            desc.style.fontSize = "12px";
                            desc.style.color = "#555";
                            desc.style.marginBottom = "5px";
                            eventDiv.appendChild(desc);
                        }

                        // Дії / кроки
                        const steps = actions
                            .filter(a => String(a.event._id || a.event) === String(ev._id))
                            .sort((a, b) => a.stepNumber - b.stepNumber);

                        if (steps.length > 0) {
                            const stepsDiv = document.createElement("div");
                            stepsDiv.style.marginTop = "5px";
                            stepsDiv.style.display = "none";

                            steps.forEach(s => {
                                const stepCard = document.createElement("div");
                                stepCard.style.border = "1px solid #ccc";
                                stepCard.style.borderRadius = "4px";
                                stepCard.style.padding = "5px 10px";
                                stepCard.style.marginBottom = "3px";
                                stepCard.style.background = "#fafafa";
                                stepCard.style.fontSize = "14px";

                                stepCard.innerHTML = `<strong>Шаг ${s.stepNumber}:</strong> ${s.actionType} — ${s.content}`;
                                stepCard.title = "Натисніть, щоб скопіювати крок";

                                stepCard.addEventListener("click", (e) => {
                                    e.stopPropagation(); // щоб не спрацював toggle події
                                    copyToClipboard(s.content);
                                });

                                stepsDiv.appendChild(stepCard);
                            });

                            eventDiv.appendChild(stepsDiv);

                            // Клік на подію відкриває / закриває кроки
                            eventDiv.addEventListener("click", () => {
                                stepsDiv.style.display = stepsDiv.style.display === "none" ? "block" : "none";
                            });
                        }

                        groupItems.appendChild(eventDiv);
                    });

                    // Клік на групу відкриває / закриває події
                    groupHeader.addEventListener("click", () => {
                        Array.from(groupItems.children).forEach(c => {
                            c.style.display = c.style.display === "none" ? "block" : "none";
                        });
                    });

                    resultsContainer.appendChild(groupHeader);
                    resultsContainer.appendChild(groupItems);
                });
            }

            renderFiltered();
            searchBox.addEventListener("input", e => renderFiltered(e.target.value));

        } catch (err) {
            console.error(err);
            list.innerHTML = "Error loading events";
        }
    }

    function togglePanel(btn, panel, loader, listSelector) {
        const isHidden = panel.style.display === "none";
        panel.style.display = isHidden ? "block" : "none";
        btn.classList.toggle("success", isHidden);
        btn.classList.toggle("danger", !isHidden);
        if (isHidden) loader(panel.querySelector(listSelector));
    }

    btnTags.addEventListener("click", () => togglePanel(btnTags, tagPanel, loadTags, "#tag-list"));

    btnTemplates.addEventListener("click", () => togglePanel(btnTemplates, tplPanel, loadEventsWithSteps, "#tpl-list"));

    btnRemoveChat.addEventListener("click", removeChatWidget);

    btnCopyLimit.addEventListener("click", async () => {
        const template = await extractLimitInfo();
        if (!template) {
            alert("Не вдалося отримати дані ліміту!");
            return;
        }
        copyToClipboard(template);
        alert("Шаблон ліміту скопійовано в буфер обміну!");
    });

    btnCopyLotteries.addEventListener("click", () => {
        const message = generateLotteryMessage();
        if (!message) {
            alert("Лотереї з безкоштовними шансами не знайдено!");
            return;
        }
        copyToClipboard(message);
        alert("Шаблон лотерей скопійовано в буфер обміну!");
    });

    let filterTodayActive = false;
    let autoRefreshInterval = null;
    let autoClickInterval = null;
    let countdownIntervalClick = null;
    let remainingTime = 60; // 1 хв = 60 секунд
    let countdownInterval = null;
    let autoRefreshActive = false;
    let countdownSeconds = 180;

    function applyTodayFilter() {
        const today = new Date().toISOString().split("T")[0]; // YYYY-MM-DD
        const rows = document.querySelectorAll(".el-table__body tbody tr");

        rows.forEach(row => {
            const dateCell = row.querySelector(".el-table_1_column_10 .cell b");
            if (!dateCell) return;

            const cellText = dateCell.textContent.trim();
            const cellDate = cellText.split(" ")[0].split(".").reverse().join("-"); // YYYY-MM-DD

            if (filterTodayActive && cellDate !== today) {
                row.style.display = "none";
            } else {
                row.style.display = "";
            }
        });
    }

    btnFilterToday.addEventListener("click", () => {
        filterTodayActive = !filterTodayActive; // toggle
        applyTodayFilter();

        // змінюємо вигляд кнопки
        if (filterTodayActive) {
            btnFilterToday.classList.add("active");
            btnFilterToday.textContent = "📆 -";
        } else {
            btnFilterToday.classList.remove("active");
            btnFilterToday.textContent = "📆 +";
        }
    });

    function triggerShowButton() {
        const showBtn = document.querySelector(".form-filters .load-btn.btn-main.btn-green");
        if (showBtn) {
            showBtn.click();
            console.log("Таблиця оновлена (натиснуто 'Показати')");
        } else {
            console.warn("Кнопку 'Показати' не знайдено!");
        }
    }

    function startCountdown(btn) {
        if (countdownInterval) clearInterval(countdownInterval);
        countdownSeconds = 180; // сброс

        btn.textContent = formatTime(countdownSeconds);

        countdownInterval = setInterval(() => {
            countdownSeconds--;
            if (countdownSeconds <= 0) {
                countdownSeconds = 180; // сброс
            }
            btn.textContent = formatTime(countdownSeconds);
        }, 1000);
    }

    function stopCountdown(btn) {
        if (countdownInterval) clearInterval(countdownInterval);
        btn.textContent = "Auto OFF";
    }

    function formatTime(seconds) {
        const min = String(Math.floor(seconds / 60)).padStart(2, "0");
        const sec = String(seconds % 60).padStart(2, "0");
        return `${min}:${sec}`;
    }

    btnAutoRefresh.addEventListener("click", () => {
        autoRefreshActive = !autoRefreshActive;

        if (autoRefreshActive) {
            btnAutoRefresh.classList.add("success");
            btnAutoRefresh.classList.remove("danger");

            // одразу оновлюємо таблицю
            triggerShowButton();

            // запускаем автообновление
            autoRefreshInterval = setInterval(triggerShowButton, 180 * 1000);

            // запускаем таймер обратного отсчета
            startCountdown(btnAutoRefresh);
        } else {
            btnAutoRefresh.classList.remove("success");
            btnAutoRefresh.classList.add("danger");

            if (autoRefreshInterval) {
                clearInterval(autoRefreshInterval);
                autoRefreshInterval = null;
            }

            stopCountdown(btnAutoRefresh);
        }
    });

    btnAutoClick.addEventListener("click", () => {
        const targetButton = document.querySelector('button[title="Часто не натискати!"]');

        if (autoClickInterval) {
            // 🔴 Вимикаємо автоклік
            clearInterval(autoClickInterval);
            clearInterval(countdownIntervalClick);
            autoClickInterval = null;
            countdownIntervalClick = null;
            autoClickTimer.style.display = "none";
            btnAutoClick.classList.remove("success");
            btnAutoClick.classList.add("danger");
            btnAutoClick.textContent = "⚙️";
            console.log("⛔️ Автонатискання вимкнено");
            return;
        }

        if (!targetButton) {
            alert("Кнопку 'Часто не натискати!' не знайдено!");
            return;
        }

        // 🟢 Активуємо автоклік
        btnAutoClick.classList.remove("danger");
        btnAutoClick.classList.add("success");
        btnAutoClick.textContent = "🟢";
        autoClickTimer.style.display = "inline";

        const clickDelay = 60; // секунд між кліками
        remainingTime = clickDelay;
        autoClickTimer.textContent = `(${formatTime(remainingTime)})`;

        const doClick = () => {
            const btn = document.querySelector('button[title="Часто не натискати!"]');
            if (!btn) {
                console.warn("⚠️ Кнопку більше не знайдено — автооновлення зупинено.");
                clearInterval(autoClickInterval);
                clearInterval(countdownIntervalClick);
                autoClickTimer.style.display = "none";
                btnAutoClick.classList.remove("success");
                btnAutoClick.classList.add("danger");
                btnAutoClick.textContent = "⚙️";
                return;
            }
            btn.click();
            console.log("✅ Кнопку натиснуто:", new Date().toLocaleTimeString());
            remainingTime = clickDelay; // перезапускаємо таймер після кліку
        };

        // 🟩 Перший клік одразу
        doClick();

        // 🕒 Таймер зворотного відліку
        countdownIntervalClick = setInterval(() => {
            remainingTime--;
            if (remainingTime <= 0) remainingTime = 0;
            autoClickTimer.textContent = `(${formatTime(remainingTime)})`;
        }, 1000);

        // 🔁 Автоклік кожні 60 сек
        autoClickInterval = setInterval(doClick, clickDelay * 1000);
    });

    function formatTime(sec) {
        const m = Math.floor(sec / 60);
        const s = sec % 60;
        return `${m}:${s.toString().padStart(2, "0")}`;
    }


    // === Добавляем CSS для подсветки ===
    const style = document.createElement("style");
    style.textContent = `
        tr.highlighted {
            background-color: #fff3cd !important;
            transition: background-color 0.3s;
        }
    `;

    style.textContent += `
        .helper-lock-btn {
        float: right;
        margin-left: 8px;
        background: transparent;
        border: none;
        font-size: 16px;
        cursor: pointer;
        color: #444;
        transition: transform 0.2s;
        }
        .helper-lock-btn:hover {
        transform: scale(1.2);
        }
    `;

    style.textContent += `
        #tag-panel {
            background-color: rgba(255, 255, 255, 0.85); /* білий фон з 85% непрозорості */
            backdrop-filter: blur(6px); /* легке розмиття фону позаду */
            border: 1px solid rgba(0, 0, 0, 0.1);
            box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
        }
    `;

    document.head.appendChild(style);

    // === Уникальный ключ для этой вкладки ===
    // Если вкладка перезагрузится — ключ сохраняется, если открыть новую — создастся новый
    if (!sessionStorage.getItem("tabId")) {
        sessionStorage.setItem("tabId", crypto.randomUUID());
    }
    const tabId = sessionStorage.getItem("tabId");

    // === Основная логика ===
    function initRowHighlighter() {
        const rows = document.querySelectorAll("tbody tr.el-table__row");
        if (!rows.length) return;

        const storageKey = `lastOpenedRequest_${tabId}`;

        // Снимаем старое выделение
        rows.forEach(r => r.classList.remove("highlighted"));

        // Получаем сохранённый ID
        const lastOpenedId = sessionStorage.getItem(storageKey);

        // Подсвечиваем строку с нужным ID
        if (lastOpenedId) {
            rows.forEach(row => {
                const idCell = row.querySelector(".el-table_1_column_1 .cell"); // замени, если ID в другой колонке
                if (idCell && idCell.textContent.trim() === lastOpenedId) {
                    row.classList.add("highlighted");
                }
            });
        }

        // Навешиваем обработчики кликов по ссылкам
        document.querySelectorAll(".request-name").forEach(span => {
            span.addEventListener("click", e => {
                const row = e.target.closest("tr.el-table__row");
                if (!row) return;

                const idCell = row.querySelector(".el-table_1_column_1 .cell");
                if (!idCell) return;

                const currentId = idCell.textContent.trim();

                // Сохраняем ID в sessionStorage для текущей вкладки
                sessionStorage.setItem(storageKey, currentId);

                // Снимаем выделение со всех
                rows.forEach(r => r.classList.remove("highlighted"));

                // Подсвечиваем текущую строку
                row.classList.add("highlighted");

                console.log(`💾 [tab:${tabId}] Сохранено ID ${currentId}`);
            });
        });
    }

    // === Инициализация после загрузки таблицы ===
    setTimeout(initRowHighlighter, 1000);

    // === Наблюдение за DOM (если таблица обновляется динамически) ===
    const observer = new MutationObserver(() => {
        if (document.querySelector("tbody tr.el-table__row")) {
            initRowHighlighter();
        }
    });
    observer.observe(document.body, { childList: true, subtree: true });

    function formatDate(d) {
        return d.toLocaleDateString("uk-UA", { day: "2-digit", month: "2-digit", year: "numeric" });
    }

    btnCheckPayment?.addEventListener("click", () => {
        const rows = Array.from(document.querySelectorAll(".el-table__body tbody tr"));
        if (!rows.length) {
            alert("Таблиця не знайдена.");
            return;
        }

        // 1️⃣ Знаходимо найновіший PENDING
        const pendingRow = rows.find(row => row.innerText.includes("PENDING"));
        if (!pendingRow) {
            alert("Не знайдено активного запиту PENDING.");
            return;
        }

        // 2️⃣ Отримуємо дату створення запиту
        let requestDateStr = pendingRow.querySelector(".time-zone-date b")?.innerText?.trim();
        if (!requestDateStr) {
            alert("Не вдалося отримати дату створення запиту.");
            return;
        }

        const requestDate = parseDateTime(requestDateStr); // 🟢 Парсимо ОРИГІНАЛ

        // 🔹 Форматуємо лише для відображення (не для parseDateTime)
        const requestDateStrFormatted = formatDateWithO(requestDateStr);

        // 3️⃣ Підрахунок усіх COMPLETED за сьогодні
        const today = formatDate(new Date());
        let totalCompletedToday = 0;

        rows.forEach(row => {
            if (row.innerText.includes("COMPLETED")) {
                const amountEl = row.querySelector(".el-table_1_column_3 span, .el-table_1_column_3 p span");
                const dateEl = row.querySelector(".d-flex.flex-column span:last-child");
                if (amountEl && dateEl) {
                    const dateStr = dateEl.innerText.trim();
                    const dateObj = parseDateTime(dateStr);
                    if (formatDate(dateObj) === today) {
                        const amount = parseFloat(amountEl.innerText.replace(/[^\d.]/g, ""));
                        if (!isNaN(amount)) totalCompletedToday += amount;
                    }
                }
            }
        });

        const now = new Date();
        const diffHours = (now - requestDate) / 1000 / 60 / 60;

        // 🧾 Базове повідомлення
        let message = `Вітаю з виграшем у SuperGra — приємно бачити Ваш успіх! 🎉\n\n`;

        // 🧮 Умови за часом і лімітом
        if (totalCompletedToday >= 30000) {
            message += `Звертаю увагу, що сьогодні Ви вже досягнули денного ліміту виплат у розмірі 30 000 гривень. Наступна виплата буде опрацьована після опівночі.\n\n`;
            message += `Вітаю з таким чудовим виграшем! Бажаю ще більше перемог! 🌟`;
        } else if (diffHours <= 5) {
            message += `Перевірив запит, який Ви створили ${requestDateStrFormatted}, та запевняю, що запит на виплату вже в обробці та під повним контролем. Жодних затримок немає. ✅\n\n`;

            message += `Маленька порада — будь ласка, не скасовуйте запит на виплату та не створюйте новий, адже тоді його місце у черзі зміститься, і доведеться очікувати довше.\n\n`;

            message += `Середній час опрацювання заявок з нашого боку становить до 5 годин, тож ми залишаємося з Вами на зв’язку й уважно слідкуємо за статусом виплати.\n\n`;
            message += `Трішки терпіння — і все буде супер! 😉`;
        } else if (diffHours > 5 && diffHours <= 5.5) {
            message += `Маленька порада — будь ласка, не скасовуйте запит на виплату та не створюйте новий, адже тоді його місце у черзі зміститься, і доведеться очікувати довше.\n\n`;
            message += `Ми залишаємося на зв’язку та контролюємо процес. 💪`;
        } else if (diffHours > 5.5) {
            message += `Ваш запит уже перевищив стандартний час обробки, ймовірно, очікує фінальну перевірку фінансовим відділом.\n\n`;
            message += `Ми обов’язково повідомимо, щойно кошти буде зараховано. Дякуємо за терпіння! 🙏`;
        }

        copyToClipboard(message);
        alert(`Повідомлення скопійовано в буфер обміну!\n\n(Сума COMPLETED за сьогодні: ${totalCompletedToday} гривень)`);
    });

    // --- кнопка перевірки статусу виплати ---

    // Функція, яка чекає появи елемента в DOM
    function waitForElement(selector, timeout = 3000) {
        return new Promise((resolve, reject) => {
            const el = document.querySelector(selector);
            if (el) return resolve(el);

            const observer = new MutationObserver((mutations) => {
                const elNow = document.querySelector(selector);
                if (elNow) {
                    observer.disconnect();
                    resolve(elNow);
                }
            });

            observer.observe(document.body, { childList: true, subtree: true });

            setTimeout(() => {
                observer.disconnect();
                reject(new Error(`Element ${selector} не з’явився за ${timeout}мс`));
            }, timeout);
        });
    }

    btnCheckReject.addEventListener("click", async () => {
        const rows = Array.from(document.querySelectorAll("table.el-table__body tr.el-table__row"));
        if (!rows.length) return alert("Таблиця порожня");

        const rejectedRow = rows.find(row => {
            const status = row.querySelector("p.el-tooltip__trigger b span b");
            return status && status.textContent.trim() === "REJECTED";
        });

        if (!rejectedRow) return alert("REJECTED рядок не знайдено");

        // Витягуємо суму та дату
        const amount = rejectedRow.querySelector("td:nth-child(2) b")?.textContent.trim() || "X UAH";
        const dateCreated = rejectedRow.querySelector("td:nth-child(3) b")?.textContent.trim() || "дата невідома";

        // 🔹 Додаємо форматування з "о"
        const dateCreatedFormatted = formatDateWithO(dateCreated);

        try {
            const statusItem = await waitForElement("div.status-item", 5000);

            const methodSpan = Array.from(statusItem.querySelectorAll("span"))
                .find(s => s.textContent.includes("|"));
            const methodFull = methodSpan ? methodSpan.textContent.split("|")[1].trim() : "Платіжний засіб невідомий";

            let message = `Бачу, що виплату на суму ${amount} від ${dateCreatedFormatted} було відхилено, тому що фінансовий відділ попросив верифікувати платіжний засіб ${methodFull}.  

Щоб підказати як це можна зробити, уточніть, будь ласка, якому банку належить Ваша картка?`;

            if (methodFull.toLowerCase().includes("переподати на картку власника профіля")) {
                message = `Мушу Вам повідомити, що дозволено використання виключно Ваших платіжних методів. 

7.5. Поповнення Клієнтського рахунку Гравцем повинно бути здійснено виключно самостійно, з власного банківського, платіжного рахунку або будь-яким іншим способом, відповідно до Правил.  
8.5. Виплата грошових коштів (здійснення виплат) з Клієнтського рахунку здійснюється тільки при підтвердженні того, що Гравець є власником рахунків у платіжних системах, банківських установах. Виплата грошових коштів на користь інших (третіх) осіб не здійснюється та забороняється.  

Прошу надалі використовувати лише власні платіжні засоби, адже за порушення правил Вам може бути заблоковано можливість поповнення. 

Будь ласка, створіть запит на виплату на картку, що зроблена на Ваше ім'я.`;

                // Якщо одночасно є документ підтвердження адреси
                if (methodFull.toLowerCase().includes("документ підтвердження адреси проживання")) {
                    message += `

А також, фінансовий відділ надіслав запит на документ, що підтверджує Ваше місце проживання.  

Для цього Вам потрібно перейти до Вашого особистого кабінету, натиснути на іконку з зображенням олівця та вказати адресу. Потім натиснути “Додати документ” і завантажити один із документів з переліку: 
- фото прописки в паспорті та першого розвороту паспорта; 
- виписка з банку; 
- квитанція про оплату комунальних послуг; 
- договір про оренду; 
- витяг про місце проживання. 

Важливо, щоб вказана адреса збігалася з тією, що у документі.`;
                }
            } else if (methodFull.toLowerCase().includes("документ підтвердження адреси проживання")) {
                // Якщо тільки документ
                message += `

Фінансовий відділ надіслав запит на документ, що підтверджує Ваше місце проживання.  

Для цього Вам потрібно перейти до Вашого особистого кабінету, натиснути на іконку з зображенням олівця та вказати адресу. Потім натиснути “Додати документ” і завантажити один із документів з переліку: 
- фото прописки в паспорті та першого розвороту паспорта; 
- виписка з банку; 
- квитанція про оплату комунальних послуг; 
- договір про оренду; 
- витяг про місце проживання. 

Важливо, щоб вказана адреса збігалася з тією, що у документі.`;
            }

            // Копіюємо в буфер обміну
            await navigator.clipboard.writeText(message);
            alert("Скопійовано!");
        } catch (err) {
            console.error("Помилка:", err.message);
            alert("Не вдалося отримати платіжний метод.");
        }
    });

    // Посилання на панель (для toggle)
    let multiAccountPanel = null;

    function extractFieldValue(labelText) {
        const rows = document.querySelectorAll(".table-row");
        for (const row of rows) {
            const label = row.querySelector(".table-row__label");
            if (label && label.textContent.trim().startsWith(labelText)) {
                const valueEl = row.querySelector(".table-row__value");
                return valueEl ? valueEl.textContent.trim() : "";
            }
        }
        return "";
    }

    btnMultiAccount.addEventListener("click", async () => {
        // Якщо панель вже існує — закриваємо її
        if (multiAccountPanel) {
            multiAccountPanel.remove();
            multiAccountPanel = null;

            // Змінюємо кнопку на "закрито" (danger)
            btnMultiAccount.classList.remove("success");
            btnMultiAccount.classList.add("danger");
            return;
        }

        // Панель закрита → відкриваємо
        const panel = document.createElement("div");
        panel.className = "multi-panel";
        multiAccountPanel = panel;

        // Міняємо кнопку на "відкрито" (success)
        btnMultiAccount.classList.remove("danger");
        btnMultiAccount.classList.add("success");

        const header = document.createElement("div");
        header.className = "multi-panel-header";
        header.textContent = "Відновлення доступу";
        panel.appendChild(header);

        // Автоматичне витягування даних зі сторінки
        const extractedEmail = extractFieldValue("Пошта:");
        const extractedPhone = extractFieldValue("Телефон:");

        const emailInput = document.createElement("input");
        emailInput.type = "text";
        emailInput.placeholder = "Введіть пошту";
        emailInput.value = extractedEmail || "";
        emailInput.className = "multi-input";

        const phoneInput = document.createElement("input");
        phoneInput.type = "text";
        phoneInput.placeholder = "Введіть номер";
        phoneInput.value = extractedPhone || "";
        phoneInput.className = "multi-input";

        panel.appendChild(emailInput);
        panel.appendChild(phoneInput);

        const btnCopyData = document.createElement("button");
        btnCopyData.textContent = "Шаблон для дубльованого кабінету";
        btnCopyData.className = "multi-btn";
        btnCopyData.addEventListener("click", () => {
            const template = `Бачу, що Ви звертаєтесь із дубльованого кабінету. Правила нашого онлайн-казино забороняють створювати такі кабінети — вони блокуються. Тому, грати та робити поповнення з нього Ви не можете.

Щоб допомогти Вам повернутись у Ваш раніше створений кабінет, підкажіть, будь ласка: 
Чи маєте зараз доступ до електронної пошти ${emailInput.value} або номера телефону ${phoneInput.value}?`;
            copyToClipboard(template);
        });

        const btnCopyEmail = document.createElement("button");
        btnCopyEmail.textContent = "Шаблон відновлення через пошту";
        btnCopyEmail.className = "multi-btn";
        btnCopyEmail.addEventListener("click", () => {
            const template = `Щоб відновити доступ до кабінету за поштою, будь ласка, зробіть наступне: 
1. Вийдіть з кабінету, в якому Ви зараз перебуваєте. 
2. Натисніть кнопку “Увійти”, а потім оберіть “Відновити пароль”. 
3. У полі для пошти введіть: ${emailInput.value} та натисніть “Далі”. 
4. Перейдіть до цієї пошти, відкрийте лист від SuperGra та натисніть кнопку “Перейти на сайт”. 
5. Введіть новий пароль і підтвердіть.`;
            copyToClipboard(template);
        });

        const btnCopyPhone = document.createElement("button");
        btnCopyPhone.textContent = "Шаблон відновлення через телефон";
        btnCopyPhone.className = "multi-btn";
        btnCopyPhone.addEventListener("click", () => {
            const template = `Щоб відновити доступ до кабінету за номером, будь ласка, зробіть наступне: 
1. Вийдіть з кабінету, в якому Ви зараз перебуваєте. 
2. Натисніть кнопку “Увійти”, а потім оберіть “Відновити пароль”. 
3. У полі для номера введіть: ${phoneInput.value} та натисніть “Далі”. 
4. Вам прийде повідомлення з кодом від SuperGra, введіть його в поле “Введіть код”. 
5. Введіть новий пароль і підтвердіть.`;
            copyToClipboard(template);
        });

        const btnContainer = document.createElement("div");
        btnContainer.className = "multi-btn-container";
        btnContainer.appendChild(btnCopyData);
        btnContainer.appendChild(btnCopyEmail);
        btnContainer.appendChild(btnCopyPhone);

        panel.appendChild(btnContainer);
        document.body.appendChild(panel);

        makeDraggable(panel, header);
    });


}
