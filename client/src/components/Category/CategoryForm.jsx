import React from "react";

export default function CategoryForm({ onSubmit, initialData = {}, darkMode }) {
  const [name, setName] = React.useState(initialData?.name || "");
  const [type, setType] = React.useState(initialData?.type || "Чат");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ name, type });
    setName("");
    setType("Чат");
  };

  // Універсальний клас для всіх полів
  const inputClass = `p-2 border rounded w-full 
    ${darkMode
      ? "bg-gray-700 text-gray-100 placeholder-gray-400 border-gray-600"
      : "bg-white text-gray-900 placeholder-gray-500 border-gray-300"}`;

  return (
    <form onSubmit={handleSubmit} className={`flex flex-col gap-2 p-4 border rounded shadow-md mb-4
      ${darkMode ? "bg-gray-800" : "bg-white"}`}>
      <input
        type="text"
        placeholder="Назва категорії"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className={inputClass}
        required
      />
      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        className={inputClass}
      >
        <option>Чат</option>
        <option>Дзвінок</option>
      </select>
      <button
        type="submit"
        className={`p-2 rounded transition ${darkMode
            ? "bg-blue-500 text-gray-900 hover:bg-blue-400"
            : "bg-blue-600 text-white hover:bg-blue-700"
          }`}
      >
        Зберегти
      </button>
    </form>
  );
}
