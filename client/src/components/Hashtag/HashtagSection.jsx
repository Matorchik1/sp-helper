import React, { useState } from "react";
import HashtagForm from "./HashtagForm";
import HashtagList from "./HashtagList";

export default function HashtagSection({ hashtags, onCreate, onUpdate, onDelete, darkMode }) {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);

  const handleAddClick = () => {
    setEditing(null);
    setShowForm((prev) => !prev);
  };

  const handleSubmit = async (ht) => {
    if (editing) await onUpdate(editing._id, ht);
    else await onCreate(ht);
    setShowForm(false);
  };

  const handleEdit = async (ht, updateDirectly = false) => {
    if (updateDirectly) await onUpdate(ht._id, ht);
    else {
      setEditing(ht);
      setShowForm(true);
    }
  };

  const groups = Array.from(new Set(hashtags.map(h => h.group).filter(Boolean)));

  return (
    <div className={`p-3 border rounded mb-4 ${darkMode ? "bg-gray-900 border-gray-700" : "bg-white border-gray-300"}`}>
      <div className="flex justify-between items-center mb-3">
        <h2 className={`text-xl font-semibold ${darkMode ? "text-gray-100" : "text-gray-800"}`}>Хештеги</h2>
        <button
          onClick={handleAddClick}
          className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition"
        >
          {showForm ? "Закрити" : "Додати"}
        </button>
      </div>

      {showForm && (
        <HashtagForm
          onSubmit={handleSubmit}
          initialData={editing}
          darkMode={darkMode}
          groups={groups}
        />
      )}

      <HashtagList
        hashtags={hashtags}
        onDelete={onDelete}
        onEdit={handleEdit}
        darkMode={darkMode}
      />
    </div>
  );
}
