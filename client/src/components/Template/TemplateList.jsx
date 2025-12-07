import React from "react";

export default function TemplateList({ templates, onDelete, onEdit, categoriesMap, darkMode }) {
  return (
    <div className="grid gap-2">
      {templates.map(t => (
        <div
          key={t._id}
          className={`flex justify-between p-2 border rounded transition ${
            darkMode ? "bg-gray-800 border-gray-700 text-gray-100" : "bg-white border-gray-300 text-gray-900"
          }`}
        >
          <div>
            <div className="font-semibold">{t.name} ({t.type})</div>
            {t.description && <div className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>{t.description}</div>}
            {t.link && (
              <a
                href={t.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`underline ${darkMode ? "text-blue-400" : "text-blue-500"}`}
              >
                {t.link}
              </a>
            )}
            {t.tags?.length > 0 && <div className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-500"}`}>{t.tags.join(", ")}</div>}
            <div className={`text-xs italic ${darkMode ? "text-gray-400" : "text-gray-500"}`}>{categoriesMap[t.category] || "Без категорії"}</div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => onEdit(t)}
              className={`px-2 py-1 rounded transition ${
                darkMode ? "bg-yellow-400 text-gray-900 hover:bg-yellow-300" : "text-yellow-500 hover:bg-yellow-100"
              }`}
            >
              Редагувати
            </button>
            <button
              onClick={() => onDelete(t._id)}
              className={`px-2 py-1 rounded transition ${
                darkMode ? "bg-red-500 text-white hover:bg-red-400" : "text-red-500 hover:bg-red-100"
              }`}
            >
              Видалити
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
