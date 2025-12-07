import React, { useMemo, useState } from "react";

function HashtagItem({ h, onEdit, onDelete, darkMode }) {
  // Визначаємо, чи фон темний
  const isBgDark = () => {
    if (!h.background) return darkMode; // якщо немає кольору, враховуємо darkMode
    const c = h.background.replace("#", "");
    const r = parseInt(c.substr(0, 2), 16);
    const g = parseInt(c.substr(2, 2), 16);
    const b = parseInt(c.substr(4, 2), 16);
    return (r*0.299 + g*0.587 + b*0.114) < 186;
  };

  const textColorClass = isBgDark() ? "text-white" : "text-gray-900";
  const btnBlue = darkMode ? "bg-blue-500 hover:bg-blue-400 text-white" : "bg-blue-600 hover:bg-blue-700 text-white";
  const btnRed = darkMode ? "bg-red-500 hover:bg-red-400 text-white" : "bg-red-600 hover:bg-red-700 text-white";

  return (
    <div
      className={`flex justify-between p-3 rounded items-start transition-colors duration-200`}
      style={{ backgroundColor: h.background || (darkMode ? "#2d3748" : "#f0f0f0") }}
    >
      <div className={`flex flex-col gap-1 ${textColorClass}`}>
        <span className="font-semibold">{h.displayName || h.hashtag}</span>
        <span className="text-sm opacity-80">{h.hashtag}</span>
        {h.description && (
          <span className="text-sm opacity-70">{h.description}</span>
        )}
        {h.group && (
          <span className="text-sm opacity-60">Група: {h.group}</span>
        )}
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => onEdit(h)}
          className={`px-2 py-1 rounded border transition-colors duration-200 ${btnBlue}`}
        >
          Редагувати
        </button>
        <button
          onClick={() => onDelete(h._id)}
          className={`px-2 py-1 rounded border transition-colors duration-200 ${btnRed}`}
        >
          Видалити
        </button>
      </div>
    </div>
  );
}

export default function HashtagList({ hashtags, onDelete, onEdit, darkMode }) {
  const grouped = useMemo(() => {
    const map = {};
    hashtags.forEach((h) => {
      const grp = h.group || "Без групи";
      if (!map[grp]) map[grp] = [];
      map[grp].push(h);
    });

    const sorted = {};
    Object.keys(map)
      .filter((g) => g !== "Без групи")
      .forEach((g) => (sorted[g] = map[g]));
    if (map["Без групи"]) sorted["Без групи"] = map["Без групи"];

    return sorted;
  }, [hashtags]);

  const [collapsedGroups, setCollapsedGroups] = useState({});

  const toggleGroup = (groupName) => {
    setCollapsedGroups((prev) => ({
      ...prev,
      [groupName]: !prev[groupName],
    }));
  };

  return (
    <div className="flex flex-col gap-6 w-full">
      {Object.entries(grouped).map(([groupName, items]) => (
        <div key={groupName} className="flex flex-col gap-3 w-full">
          <div
            className={`flex justify-between items-center cursor-pointer font-bold text-lg
              ${darkMode ? "text-gray-100" : "text-gray-800"}`}
            onClick={() => toggleGroup(groupName)}
          >
            <span>{groupName} ({items.length})</span>
            <span>{collapsedGroups[groupName] ? "▸" : "▾"}</span>
          </div>
          {!collapsedGroups[groupName] && (
            <div className="flex flex-col gap-2">
              {items.map((h) => (
                <HashtagItem key={h._id} h={h} onEdit={onEdit} onDelete={onDelete} darkMode={darkMode} />
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
