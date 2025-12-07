import React, { useState } from "react";

export default function TemplateForm({ onSubmit, categories = [], initialData = {}, darkMode }) {
  const [name, setName] = useState(initialData?.name || "");
  const [type, setType] = useState(initialData?.type || "Чат");
  const [description, setDescription] = useState(initialData?.description || "");
  const [link, setLink] = useState(initialData?.link || "");
  const [tags, setTags] = useState(initialData?.tags?.join(",") || "");
  const [category, setCategory] = useState(initialData?.category || "");
  const [note, setNote] = useState(initialData?.note || ""); // <-- нове поле

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      name,
      type,
      description,
      link,
      tags: tags.split(",").map(t => t.trim()).filter(Boolean),
      category,
      note // <-- передаємо примітку
    });
    setName(""); setType("Чат"); setDescription(""); setLink(""); setTags(""); setCategory(""); setNote("");
  };

  const inputClass = `p-2 border rounded w-full
    ${darkMode
      ? "bg-gray-700 text-gray-100 placeholder-gray-400 border-gray-600"
      : "bg-white text-gray-900 placeholder-gray-500 border-gray-300"}`;

  const filteredCategories = categories.filter(cat => cat.type === type);

  return (
    <form onSubmit={handleSubmit} className={`flex flex-col gap-2 p-4 border rounded shadow-md mb-4
      ${darkMode ? "bg-gray-800" : "bg-white"}`}>

      <input type="text" placeholder="Назва" value={name} onChange={e => setName(e.target.value)} className={inputClass} required />

      <select value={type} onChange={e => setType(e.target.value)} className={inputClass}>
        <option>Чат</option>
        <option>Дзвінок</option>
      </select>

      <textarea
        placeholder="Опис"
        value={description}
        onChange={e => setDescription(e.target.value)}
        className={inputClass}
        rows={5}
      />

      <input type="text" placeholder="Посилання" value={link} onChange={e => setLink(e.target.value)} className={inputClass} />
      <input type="text" placeholder="Теги через коми" value={tags} onChange={e => setTags(e.target.value)} className={inputClass} />

      <select value={category} onChange={e => setCategory(e.target.value || null)} className={inputClass}>
        <option value="">Без категорії</option>
        {filteredCategories.map(cat => (
          <option key={cat._id} value={cat._id}>{cat.name}</option>
        ))}
      </select>

      <textarea
        placeholder="Примітка"
        value={note}
        onChange={e => setNote(e.target.value)}
        className={inputClass}
        rows={3}
      />

      <button type="submit" className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition">
        Зберегти
      </button>
    </form>
  );
}
