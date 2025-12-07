import React, { useState, useEffect } from "react";

export default function ScenarioForm({ templates = [], onSubmit, initialData = {}, darkMode }) {
  
  const [name, setName] = useState(initialData?.name || "");
  const [type, setType] = useState(initialData?.type || "Чат");
  const [selectedTemplates, setSelectedTemplates] = useState(
    initialData?.templates?.map(t => t._id) || []
  );
  const [search, setSearch] = useState("");
  const [expandedCategories, setExpandedCategories] = useState({}); // { categoryId: true/false }

  useEffect(() => {
    setSelectedTemplates(initialData?.templates?.map(t => t._id) || []);
  }, [initialData]);

  const handleToggleTemplate = (id) => {
    setSelectedTemplates(prev =>
      prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]
    );
  };

  const handleToggleCategory = (catId) => {
    setExpandedCategories(prev => ({ ...prev, [catId]: !prev[catId] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ name, type, templates: selectedTemplates });
  };

  // Групування шаблонів за категоріями
  const groupedTemplates = templates
    .filter(t => t.type === type)
    .reduce((acc, tpl) => {
      const catId = tpl.category?._id || "no-category";
      if (!acc[catId]) acc[catId] = [];
      acc[catId].push(tpl);
      return acc;
    }, {});

  const categoryMap = templates
    .map(t => t.category)
    .filter(Boolean)
    .reduce((acc, c) => {
      acc[c._id] = c;
      return acc;
    }, {});

  const allCategories = [{ _id: "no-category", name: "Без категорії" }, ...Object.values(categoryMap)];

  // Фільтр пошуку: категорія > назва > опис
  const filteredGroupedTemplates = {};
  for (const cat of allCategories) {
    const templatesInCat = groupedTemplates[cat._id] || [];
    const matched = templatesInCat.filter(t => {
      const nameMatch = t.name.toLowerCase().includes(search.toLowerCase());
      const descMatch = t.description?.toLowerCase().includes(search.toLowerCase());
      const catMatch = cat.name.toLowerCase().includes(search.toLowerCase());
      return nameMatch || descMatch || catMatch;
    });
    if (matched.length > 0) filteredGroupedTemplates[cat._id] = matched;
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 p-4 border rounded shadow-md">
      <input
        type="text"
        placeholder="Назва сценарію"
        value={name}
        onChange={e => setName(e.target.value)}
        className="p-2 border rounded"
        required
      />
      <div className="flex gap-2 mb-2">
        <input
          type="text"
          placeholder="Пошук по категорії, назві або опису"
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="p-2 border rounded flex-1"
        />
        <select value={type} onChange={e => setType(e.target.value)} className="p-2 border rounded flex-2">
          <option>Чат</option>
          <option>Дзвінок</option>
        </select>
      </div>

      {allCategories.map(cat => (
        filteredGroupedTemplates[cat._id] && (
          <div key={cat._id} className="border rounded mb-2">
            <div
              className={darkMode ? "bg-gray-200 p-2 cursor-pointer hover:bg-gray-300 font-semibold" : "bg-gray-200 p-2 cursor-pointer hover:bg-gray-300 font-semibold"}
              onClick={() => handleToggleCategory(cat._id)}
            >
              {cat.name} ({filteredGroupedTemplates[cat._id].length})
            </div>
            {expandedCategories[cat._id] && (
              <div className="p-2 flex flex-col gap-1">
                {filteredGroupedTemplates[cat._id].map(tpl => (
                  <div key={tpl._id} className="flex justify-between items-center border-b p-1">
                    <div>
                      <span className="font-medium">{tpl.name}</span>
                      {tpl.description && <p className="text-sm text-gray-600">{tpl.description}</p>}
                      {tpl.link && <a href={tpl.link} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">{tpl.link}</a>}
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleToggleTemplate(tpl._id)}
                        className={selectedTemplates.includes(tpl._id) ? "text-red-600" : "text-green-600"}
                      >
                        {selectedTemplates.includes(tpl._id) ? "Видалити" : "Додати"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )
      ))}

      <button type="submit" className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition mt-2">
        Зберегти
      </button>
    </form>
  );
}
