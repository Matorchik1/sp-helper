import React, { useState } from "react";
import TemplateSection from "./TemplateSection";
import CategorySection from "../Category/CategorySection";

export default function TemplatesNavigation({
  templates,
  categories,
  onCreateTemplate,
  onUpdateTemplate,
  onDeleteTemplate,
  onCreateCategory,
  onUpdateCategory,
  onDeleteCategory,
  darkMode
}) {
  const [activeTab, setActiveTab] = useState("Шаблони");
  const [subTab, setSubTab] = useState("Шаблони");

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2">
        <button
          className={`px-3 py-1 rounded transition ${
            subTab === "Шаблони"
              ? darkMode ? "bg-blue-500 text-gray-900" : "bg-blue-600 text-white"
              : darkMode ? "bg-gray-700 text-gray-100" : "bg-gray-200 text-gray-900"
          }`}
          onClick={() => setSubTab("Шаблони")}
        >
          Шаблони
        </button>
        <button
          className={`px-3 py-1 rounded transition ${
            subTab === "Категорії"
              ? darkMode ? "bg-blue-500 text-gray-900" : "bg-blue-600 text-white"
              : darkMode ? "bg-gray-700 text-gray-100" : "bg-gray-200 text-gray-900"
          }`}
          onClick={() => setSubTab("Категорії")}
        >
          Категорії
        </button>
      </div>

      <div className="mt-2">
        {subTab === "Шаблони" && (
          <TemplateSection
            templates={templates}
            categories={categories}
            onCreate={onCreateTemplate}
            onUpdate={onUpdateTemplate}
            onDelete={onDeleteTemplate}
            darkMode={darkMode} // передаємо далі
          />
        )}
        {subTab === "Категорії" && (
          <CategorySection
            categories={categories}
            onCreate={onCreateCategory}
            onUpdate={onUpdateCategory}
            onDelete={onDeleteCategory}
            darkMode={darkMode} // передаємо далі
          />
        )}
      </div>
    </div>
  );
}

