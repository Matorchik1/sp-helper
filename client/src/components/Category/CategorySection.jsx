import React, { useState } from "react";
import CategoryForm from "./CategoryForm";
import CategoryList from "./CategoryList";

export default function CategorySection({ categories, onCreate, onUpdate, onDelete }) {
  const [showForm, setShowForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("Чат"); // фільтр за типом

  const handleAddClick = () => {
    setEditingCategory(null);
    setShowForm(prev => !prev);
  };

  const handleSubmit = async (category) => {
    if (editingCategory?._id) {
      await onUpdate(editingCategory._id, category);
    } else {
      await onCreate(category);
    }
    setShowForm(false);
    setEditingCategory(null);
  };

  const handleEdit = (cat) => {
    setEditingCategory(cat);
    setShowForm(true);
  };

  // Фільтрація та пошук
  const filteredCategories = categories.filter(cat => 
    cat.type === filterType &&
    cat.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-2 border rounded mb-4">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-xl font-semibold">Категорії</h2>
        <button 
          onClick={handleAddClick} 
          className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition"
        >
          {showForm ? "Закрити" : "Додати"}
        </button>
      </div>

      {/* Пошук і фільтр */}
      <div className="flex gap-2 mb-2">
        <input
          type="text"
          placeholder="Пошук категорії"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="p-2 border rounded flex-1"
        />
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="p-2 border rounded"
        >
          <option>Чат</option>
          <option>Дзвінок</option>
        </select>
      </div>

      {showForm && (
        <CategoryForm 
          onSubmit={handleSubmit} 
          initialData={editingCategory} 
        />
      )}

      <CategoryList 
        categories={filteredCategories} 
        onDelete={onDelete} 
        onEdit={handleEdit} 
      />
    </div>
  );
}
