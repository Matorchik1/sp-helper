import React, { useState } from "react";
import TemplateForm from "./TemplateForm";

export default function TemplateSection({
  templates,
  categories,
  onCreate,
  onUpdate,
  onDelete
}) {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [type, setType] = useState("Чат");
  const [search, setSearch] = useState("");
  const [expandedCategories, setExpandedCategories] = useState({});
  const [copiedId, setCopiedId] = useState(null); // стан для копіювання

  const handleAddClick = () => {
    setEditing(null);
    setShowForm((prev) => !prev);
  };

  const handleSubmit = async (tpl) => {
    if (editing) await onUpdate(editing._id, tpl);
    else await onCreate(tpl);
    setShowForm(false);
  };

  const handleEdit = (tpl) => {
    setEditing(tpl);
    setShowForm(true);
  };

  const handleToggleCategory = (catId) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [catId]: !prev[catId]
    }));
  };

  const handleCopy = async (text, id) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1500);
    } catch (err) {
      console.error("Помилка копіювання:", err);
    }
  };

  const handleTogglePopup = async (tpl) => {
    await onUpdate(tpl._id, { ...tpl, showInPopup: !tpl.showInPopup });
  };

  // групування і фільтрування
  const groupedTemplates = templates
    .filter((t) => t.type === type)
    .reduce((acc, tpl) => {
      const catId = tpl.category?._id || "no-category";
      if (!acc[catId]) acc[catId] = [];
      acc[catId].push(tpl);
      return acc;
    }, {});

  const allCategories = [
    { _id: "no-category", name: "Без категорії" },
    ...categories
  ];

  const filteredGroupedTemplates = {};
  for (const cat of allCategories) {
    const templatesInCat = groupedTemplates[cat._id] || [];
    const matched = templatesInCat.filter((t) => {
      const nameMatch = t.name.toLowerCase().includes(search.toLowerCase());
      const descMatch = t.description
        ?.toLowerCase()
        .includes(search.toLowerCase());
      const catMatch = cat.name.toLowerCase().includes(search.toLowerCase());
      return nameMatch || catMatch || descMatch;
    });
    if (matched.length > 0) filteredGroupedTemplates[cat._id] = matched;
  }

  return (
    <div className="p-2 border rounded mb-4">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-xl font-semibold">Шаблони</h2>
        <button
          onClick={handleAddClick}
          className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
        >
          {showForm ? "Закрити" : "Додати"}
        </button>
      </div>

      {showForm && (
        <TemplateForm
          onSubmit={handleSubmit}
          initialData={editing}
          categories={categories}
        />
      )}

      <div className="flex gap-2 mb-2">
        <input
          type="text"
          placeholder="Пошук по категорії, назві або опису"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="p-2 border rounded flex-1"
        />
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="p-2 border rounded flex-2"
        >
          <option>Чат</option>
          <option>Дзвінок</option>
        </select>
      </div>

      {allCategories.map(
        (cat) =>
          filteredGroupedTemplates[cat._id] && (
            <div key={cat._id} className="border rounded mb-2">
              <div
                className="p-2 cursor-pointer hover:bg-gray-300 font-semibold"
                onClick={() => handleToggleCategory(cat._id)}
              >
                {cat.name} ({filteredGroupedTemplates[cat._id].length})
              </div>
              {expandedCategories[cat._id] && (
                <div className="p-2 flex flex-col gap-1">
                  {filteredGroupedTemplates[cat._id].map((tpl) => (
                    <div
                      key={tpl._id}
                      className="flex justify-between items-center border-b p-1"
                    >
                      <div>
                        <span className="font-medium">{tpl.name}</span>
                        {tpl.description && (
                          <p
                            onClick={() => handleCopy(tpl.description, tpl._id)}
                            className={`text-sm text-gray-600 cursor-pointer p-1 rounded ${copiedId === tpl._id ? "bg-green-200/50" : ""
                              }`}
                            title="Клікніть, щоб скопіювати"
                          >
                            {tpl.description}
                            {copiedId === tpl._id && (
                              <div className="text-green-700 font-medium mt-1">
                                (Скопійовано!)
                              </div>
                            )}
                          </p>
                        )}

                        {tpl.note && (
                          <p
                            onClick={() => handleCopy(tpl.note, tpl._id)}
                            className={`text-sm text-gray-500 cursor-pointer p-1 rounded ${copiedId === tpl._id ? "bg-green-200/50" : ""}`}
                            title="Клікніть, щоб скопіювати"
                          >
                            {tpl.note}
                            {copiedId === tpl._id && (
                              <div className="text-green-700 font-medium mt-1">(Скопійовано!)</div>
                            )}
                          </p>
                        )}


                        {tpl.link && (
                          <a
                            href={tpl.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 underline"
                          >
                            {tpl.link}
                          </a>
                        )}
                      </div>
                      <div className="flex gap-3 items-center">
                        {/* чекбокс для showInPopup */}
                        <label className="flex items-center gap-1 text-sm cursor-pointer">
                          <input
                            type="checkbox"
                            checked={tpl.showInPopup || false}
                            onChange={() => handleTogglePopup(tpl)}
                          />
                          У попап
                        </label>

                        <button
                          onClick={() => handleEdit(tpl)}
                          className="text-blue-600 hover:text-yellow-500"
                        >
                          Редагувати
                        </button>
                        <button
                          onClick={() => onDelete(tpl._id)}
                          className="text-red-600 hover:text-red-500"
                        >
                          Видалити
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
      )}
    </div>
  );
}
