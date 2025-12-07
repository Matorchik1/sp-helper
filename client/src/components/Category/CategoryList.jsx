import React from "react";

export default function CategoryList({ categories, onDelete, onEdit }) {
  return (
    <div className="grid gap-2">
      {categories.map((cat) => (
        <div key={cat._id} className="flex justify-between p-2 border rounded">
          <span>{cat.name}</span>
          <div className="flex gap-2">
            <button onClick={() => onEdit(cat)} className="text-blue-600 hover:text-yellow-500">Редагувати</button>
            <button onClick={() => onDelete(cat._id)} className="text-red-500 hover:text-red-500">Видалити</button>
          </div>
        </div>
      ))}
    </div>
  );
}
