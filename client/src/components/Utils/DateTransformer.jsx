import React, { useState } from "react";

const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function DateTransformer() {
  const [inputDate, setInputDate] = useState("");
  const [formattedDate, setFormattedDate] = useState("");
  const [daysToAdd, setDaysToAdd] = useState("");
  const [dateWithDays, setDateWithDays] = useState("");
  const [copiedField, setCopiedField] = useState("");
  const [breakStart, setBreakStart] = useState("");
  const [breakDuration, setBreakDuration] = useState(15);
  const [breakEnd, setBreakEnd] = useState("");

  const formatSingleDate = (dateStr) => {
    const parts = dateStr.trim().split(" ");
    const [day, month, year] = parts[0].split(".").map(Number);
    let time = parts[1] || "";

    if (isNaN(day) || isNaN(month) || isNaN(year)) return null;
    if (time && time.length >= 5) time = time.slice(0, 5);

    const date = new Date(year, month - 1, day);
    const monthName = monthNames[date.getMonth()];

    return time
      ? `${monthName}, ${date.getDate()} ${date.getFullYear()} ${time}`
      : `${monthName}, ${date.getDate()} ${date.getFullYear()}`;
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setInputDate(value);
    setCopiedField("");
    setDateWithDays("");

    if (value.includes("-")) {
      const [startStr, endStr] = value.split("-").map(s => s.trim());
      const startFormatted = formatSingleDate(startStr);
      const endFormatted = formatSingleDate(endStr);
      if (startFormatted && endFormatted) {
        setFormattedDate(`${startFormatted} - ${endFormatted}`);
        return;
      }
    } else {
      const singleFormatted = formatSingleDate(value);
      if (singleFormatted) {
        setFormattedDate(singleFormatted);
        return;
      }
    }

    setFormattedDate("");
  };

  const handleCopy = (text, fieldName) => {
    if (!text) return;
    navigator.clipboard.writeText(text)
      .then(() => {
        setCopiedField(fieldName);
        setTimeout(() => setCopiedField(""), 1500);
      })
      .catch((err) => console.error("Помилка копіювання:", err));
  };

  const addDaysToDate = () => {
    const dateParts = inputDate.trim().split(" ");
    if (!dateParts[0]) return;

    const [day, month, year] = dateParts[0].split(".").map(Number);
    const timeParts = (dateParts[1] || "00:00").split(":").map(Number);
    if ([day, month, year, ...timeParts].some(isNaN)) return;

    const date = new Date(year, month - 1, day, timeParts[0] || 0, timeParts[1] || 0);
    const days = parseInt(daysToAdd);
    if (isNaN(days)) return;

    date.setDate(date.getDate() + days);

    const pad = (n) => String(n).padStart(2, "0");
    const result = `${pad(date.getDate())}.${pad(date.getMonth() + 1)}.${date.getFullYear()} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
    setDateWithDays(result);
    setCopiedField("");
  };

  const calculateBreakEnd = () => {
    if (!breakStart) return;

    const parts = breakStart.split(":").map(Number);
    if (parts.length < 2 || parts.slice(0, 2).some(isNaN)) return;

    const [hours, minutes] = parts;
    const date = new Date();
    date.setHours(hours, minutes, 0, 0);
    date.setMinutes(date.getMinutes() + Number(breakDuration));

    const pad = (n) => String(n).padStart(2, "0");
    setBreakEnd(`${pad(date.getHours())}:${pad(date.getMinutes())}`);
  };

  return (
    <div className="p-4 border rounded space-y-6">
      {/* Форматування дати */}
      <div>
        <label className="block mb-2 font-semibold">Введіть дату (DD.MM.YYYY [HH:MM] - DD.MM.YYYY [HH:MM]):</label>
        <input
          type="text"
          value={inputDate}
          onChange={handleChange}
          placeholder="26.03.2025 23:59 - 27.03.2025 00:00"
          className="border p-2 rounded w-full mb-2"
        />
        {formattedDate && (
          <p
            onClick={() => handleCopy(formattedDate, "formattedDate")}
            className="text-green-700 font-medium cursor-pointer"
            title="Клік, щоб скопіювати"
          >
            Форматована дата:
            <br />
            <strong>
              {formattedDate} {copiedField === "formattedDate" && "(Скопійовано!)"}
            </strong>
          </p>
        )}
      </div>

      {/* Додавання днів */}
      <div>
        <label className="block mb-2 font-semibold">Додати днів:</label>
        <input
          type="number"
          value={daysToAdd}
          onChange={e => setDaysToAdd(e.target.value)}
          placeholder="5"
          className="border p-2 rounded w-full mb-2"
        />
        <button
          onClick={addDaysToDate}
          className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
        >
          Додати дні
        </button>
        {dateWithDays && (
          <p
            onClick={() => handleCopy(dateWithDays, "dateWithDays")}
            className="text-green-700 font-medium cursor-pointer mt-2"
            title="Клік, щоб скопіювати"
          >
            Дата + дні:
            <br />
            <strong>
              {dateWithDays} {copiedField === "dateWithDays" && "(Скопійовано!)"}
            </strong>
          </p>
        )}
      </div>

      {/* Розрахунок перерви */}
      <div>
        <label className="block mb-2 font-semibold">Час початку перерви (HH:MM або HH:MM:SS):</label>
        <input
          type="text"
          value={breakStart}
          onChange={e => setBreakStart(e.target.value)}
          placeholder="00:47 або 00:47:28"
          className="border p-2 rounded w-full mb-2"
        />
        <label className="block mb-2 font-semibold">Тривалість перерви:</label>
        <select
          value={breakDuration}
          onChange={e => setBreakDuration(e.target.value)}
          className="border p-2 rounded w-full mb-2"
        >
          <option value={15}>15 хв</option>
          <option value={40}>40 хв</option>
        </select>
        <button
          onClick={calculateBreakEnd}
          className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
        >
          Розрахувати кінець перерви
        </button>
        {breakEnd && (
          <p
            className="text-blue-700 font-medium mt-2"
            title="Час закінчення перерви"
          >
            Кінець перерви: <strong>{breakEnd}</strong>
          </p>
        )}
      </div>

    </div>
  );
}
