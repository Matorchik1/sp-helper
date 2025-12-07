import React, { useState, useEffect } from "react";
import * as nameApi from "../../api/nameApi";

export default function NameSection() {
    const [names, setNames] = useState([]);
    const [newName, setNewName] = useState({ ukName: "", ukVocative: "", ruVariants: [] });
    const [showForm, setShowForm] = useState(false);
    const [search, setSearch] = useState("");
    const [copiedId, setCopiedId] = useState(null);

    // додано стан сортування
    const [sortField, setSortField] = useState("ukName");
    const [sortOrder, setSortOrder] = useState("asc"); // asc або desc

    const fetchNames = async () => {
        try {
            const { data } = await nameApi.getAllNames();
            setNames(data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchNames();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setNewName(prev => ({ ...prev, [name]: value }));
    };

    const handleCreateOrUpdate = async () => {
        try {
            if (newName._id) {
                await nameApi.updateName(newName._id, newName);
            } else {
                await nameApi.createName(newName);
            }
            setNewName({ ukName: "", ukVocative: "", ruVariants: [] });
            setShowForm(false);
            fetchNames();
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        try {
            await nameApi.deleteName(id);
            fetchNames();
        } catch (err) {
            console.error(err);
        }
    };

    const handleEdit = (name) => {
        setNewName(name);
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

    const toggleSort = (field) => {
        if (sortField === field) {
            // міняємо тільки порядок
            setSortOrder(prev => (prev === "asc" ? "desc" : "asc"));
        } else {
            // міняємо поле і ставимо asc
            setSortField(field);
            setSortOrder("asc");
        }
    };

    const filteredNames = names
        .filter(n =>
            n.ukName.toLowerCase().includes(search.toLowerCase()) ||
            n.ruVariants.some(r => r.toLowerCase().includes(search.toLowerCase()))
        )
        .sort((a, b) => {
            let valA = a[sortField];
            let valB = b[sortField];

            if (Array.isArray(valA)) valA = valA.join(", ");
            if (Array.isArray(valB)) valB = valB.join(", ");

            return sortOrder === "asc"
                ? valA.localeCompare(valB, "uk")
                : valB.localeCompare(valA, "uk");
        });

    return (
        <div className="p-4">
            {/* Пошук і кнопка додавання */}
            <div className="flex justify-between items-center mb-2">
                <h2 className="text-xl font-bold">Імена</h2>
                <button
                    onClick={() => {
                        setShowForm(prev => !prev);
                        setNewName({ ukName: "", ukVocative: "", ruVariants: [] });
                    }}
                    className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition"
                >
                    {showForm ? "Закрити" : "Додати"}
                </button>
            </div>

            {/* Форма */}
            {showForm && (
                <div className="border p-4 rounded mb-4 flex flex-col gap-2">
                    <input
                        type="text"
                        name="ukName"
                        placeholder="Українська форма імені"
                        value={newName.ukName}
                        onChange={handleChange}
                        className="border p-2 rounded w-full"
                    />
                    <input
                        type="text"
                        name="ukVocative"
                        placeholder="Кличний відмінок"
                        value={newName.ukVocative}
                        onChange={handleChange}
                        className="border p-2 rounded w-full"
                    />
                    <input
                        type="text"
                        name="ruVariants"
                        placeholder="Російські варіанти (через коми)"
                        value={newName.ruVariants.join(", ")}
                        onChange={e => setNewName(prev => ({
                            ...prev,
                            ruVariants: e.target.value.split(",").map(r => r.trim())
                        }))}
                        className="border p-2 rounded w-full"
                    />
                    <button
                        onClick={handleCreateOrUpdate}
                        className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 mt-2"
                    >
                        {newName._id ? "Зберегти" : "Додати"}
                    </button>
                </div>
            )}

            {/* Пошук */}
            <input
                type="text"
                placeholder="Пошук по імені"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="p-2 border rounded mb-4 w-full"
            />

            {/* Таблиця */}
            <div className="flex flex-col gap-2">
                {/* Шапка таблиці */}
                <div className="grid grid-cols-[1fr_1fr_1fr_200px] gap-4 border-b-2 pb-2 font-semibold text-center">
                    <div className="flex justify-center gap-1 items-center">
                        Укр. версія
                        <button onClick={() => toggleSort("ukName")} className="text-xs px-1 border rounded">
                            ↕
                        </button>
                    </div>
                    <div className="flex justify-center gap-1 items-center">
                        Рос. версія
                        <button onClick={() => toggleSort("ruVariants")} className="text-xs px-1 border rounded">
                            ↕
                        </button>
                    </div>
                    <div className="flex justify-center gap-1 items-center">
                        Кличний
                        <button onClick={() => toggleSort("ukVocative")} className="text-xs px-1 border rounded">
                            ↕
                        </button>
                    </div>
                    <div>Дії</div>
                </div>

                {/* Дані */}
                {filteredNames.map(n => (
                    <div
                        key={n._id}
                        className="grid grid-cols-[1fr_1fr_1fr_200px] gap-4 border p-2 rounded shadow-sm items-center text-center"
                    >
                        <div>{n.ukName}</div>
                        <div>{n.ruVariants.join(", ")}</div>
                        <div>{n.ukVocative}</div>
                        <div className="flex justify-center gap-2">
                            <button
                                onClick={() => handleEdit(n)}
                                className="text-blue-600 hover:underline text-sm"
                            >
                                Редагувати
                            </button>
                            <button
                                onClick={() => handleDelete(n._id)}
                                className="text-red-600 hover:underline text-sm"
                            >
                                Видалити
                            </button>
                            <button
                                onClick={() => handleCopy(n.ukVocative, n._id)}
                                className="text-green-600 hover:underline text-sm"
                            >
                                Скопіювати
                            </button>
                        </div>
                        {copiedId === n._id && (
                            <div className="col-span-4 text-green-700 text-sm font-medium mt-1">
                                Скопійовано!
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
