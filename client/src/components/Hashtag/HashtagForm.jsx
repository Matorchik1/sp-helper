import React, { useState, useEffect } from "react";

export default function HashtagForm({ onSubmit, initialData = {}, darkMode, groups = [] }) {
  const [hashtag, setHashtag] = useState(initialData?.hashtag || "#");
  const [displayName, setDisplayName] = useState(initialData?.displayName || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [useName, setUseName] = useState(initialData?.useName || false);
  const [background, setBackground] = useState(initialData?.background || "#2d3748"); // темний фон за замовчуванням
  const [group, setGroup] = useState(initialData?.group || "");

  useEffect(() => {
    setHashtag(initialData?.hashtag || "#");
    setDisplayName(initialData?.displayName || "");
    setDescription(initialData?.description || "");
    setUseName(initialData?.useName || false);
    setBackground(initialData?.background || "#2d3748");
    setGroup(initialData?.group || "");
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ hashtag, displayName, description, useName, background, group });

    if (!initialData?._id) {
      setHashtag("#");
      setDisplayName("");
      setDescription("");
      setUseName(false);
      setGroup("");
    }
  };

  const inputClass = `p-2 border rounded w-full 
    ${darkMode
      ? "bg-gray-700 text-gray-100 placeholder-gray-400 border-gray-600"
      : "bg-white text-gray-900 placeholder-gray-500 border-gray-300"}`;

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex flex-col gap-3 p-4 border rounded shadow-md mb-4
        ${darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-300"}`}
    >
      <textarea
        placeholder="#hashtag"
        value={hashtag}
        onChange={(e) => setHashtag(e.target.value)}
        className={inputClass}
        required
        rows={3}
      />
      <input
        type="text"
        placeholder="Відображуване ім’я"
        value={displayName}
        onChange={(e) => setDisplayName(e.target.value)}
        className={inputClass}
      />
      <input
        type="text"
        placeholder="Опис"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className={inputClass}
      />

      <div className="flex items-center gap-2">
        <label className="text-sm w-32">Фон тегу:</label>
        <input
          type="color"
          value={background}
          onChange={(e) => setBackground(e.target.value)}
          className="w-16 h-8 border rounded cursor-pointer"
        />
        <input
          type="text"
          placeholder="або введіть градієнт"
          value={background}
          onChange={(e) => setBackground(e.target.value)}
          className={`flex-1 ${inputClass}`}
        />
      </div>

      <input
        type="text"
        placeholder="Група"
        value={group}
        onChange={(e) => setGroup(e.target.value)}
        list="existing-groups"
        className={inputClass}
      />
      <datalist id="existing-groups">
        {groups.map((g, idx) => <option key={idx} value={g} />)}
      </datalist>

      <label className="text-sm flex items-center gap-2">
        <input
          type="checkbox"
          checked={useName}
          onChange={(e) => setUseName(e.target.checked)}
        />
        Додавати ім’я перед тегом
      </label>

      <button
        type="submit"
        className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition"
      >
        Зберегти
      </button>
    </form>
  );
}
