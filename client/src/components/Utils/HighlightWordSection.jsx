import React, { useState, useEffect } from "react";
import * as highlightWordApi from "../../api/highlightWordApi";

export default function HighlightWordSection() {
    const [words, setWords] = useState([]);
    const [newWord, setNewWord] = useState({ word: "", color: "red" });
    const [showForm, setShowForm] = useState(false);
    const [search, setSearch] = useState("");
    const [copiedId, setCopiedId] = useState(null);

    const fetchWords = async () => {
        try {
            const { data } = await highlightWordApi.getAllWords();
            setWords(data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchWords();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setNewWord(prev => ({ ...prev, [name]: value }));
    };

    const handleCreateOrUpdate = async () => {
        try {
            if (newWord._id) {
                await highlightWordApi.updateWord(newWord._id, newWord);
            } else {
                await highlightWordApi.createWord(newWord);
            }
            setNewWord({ word: "", color: "red" });
            setShowForm(false);
            fetchWords();
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        try {
            await highlightWordApi.deleteWord(id);
            fetchWords();
        } catch (err) {
            console.error(err);
        }
    };

    const handleEdit = (word) => {
        setNewWord(word);
        setShowForm(true);
    };

    const handleCopy = async (text, id) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopiedId(id);
            setTimeout(() => setCopiedId(null), 1500);
        } catch (err) {
            console.error("Copy failed:", err);
        }
    };

    const filteredWords = words.filter(w => w.word.toLowerCase().includes(search.toLowerCase()));

    return (
        <div className="p-4">
            <div className="flex justify-between items-center mb-2">
                <h2 className="text-xl font-bold">Слова для підсвітки</h2>
                <button
                    onClick={() => {
                        setShowForm(prev => !prev);
                        setNewWord({ word: "", color: "red" });
                    }}
                    className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition"
                >
                    {showForm ? "Закрити" : "Додати"}
                </button>
            </div>

            {showForm && (
                <div className="border p-4 rounded mb-4 flex flex-col gap-2">
                    <input
                        type="text"
                        name="word"
                        placeholder="Слово для підсвітки"
                        value={newWord.word}
                        onChange={handleChange}
                        className="border p-2 rounded w-full"
                    />
                    <input
                        type="color"
                        name="color"
                        value={newWord.color}
                        onChange={handleChange}
                        className="border p-1 rounded w-20"
                    />
                    <button
                        onClick={handleCreateOrUpdate}
                        className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 mt-2"
                    >
                        {newWord._id ? "Зберегти" : "Додати"}
                    </button>
                </div>
            )}

            <input
                type="text"
                placeholder="Пошук по слову"
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="p-2 border rounded mb-4 w-full"
            />

            <div className="flex flex-col gap-2">
                {filteredWords.map(w => (
                    <div
                        key={w._id}
                        className="flex justify-between items-center border p-2 rounded shadow-sm"
                    >
                        <span style={{ color: w.color, fontWeight: "bold" }}>{w.word}</span>
                        <div className="flex gap-2">
                            <button
                                onClick={() => handleEdit(w)}
                                className="text-blue-600 hover:underline text-sm"
                            >
                                Редагувати
                            </button>
                            <button
                                onClick={() => handleDelete(w._id)}
                                className="text-red-600 hover:underline text-sm"
                            >
                                Видалити
                            </button>
                            <button
                                onClick={() => handleCopy(w.word, w._id)}
                                className="text-green-600 hover:underline text-sm"
                            >
                                Скопіювати
                            </button>
                        </div>
                        {copiedId === w._id && (
                            <div className="text-green-700 text-sm font-medium mt-1">Скопійовано!</div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
