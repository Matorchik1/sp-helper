import React, { useState, useEffect } from "react";
import * as bankApi from "../../api/bankApi";

export default function BankStatementsSection() {
    const [statements, setStatements] = useState([]);
    const [newStatement, setNewStatement] = useState({ logo: "", name: "", description: "" });
    const [copiedId, setCopiedId] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [search, setSearch] = useState("");
    const [expandedId, setExpandedId] = useState(null); // для відкриття опису

    const fetchStatements = async () => {
        try {
            const { data } = await bankApi.getBankStatements();
            setStatements(data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchStatements();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setNewStatement(prev => ({ ...prev, [name]: value }));
    };

    const handleCreateOrUpdate = async () => {
        try {
            if (newStatement._id) {
                await bankApi.updateBankStatement(newStatement._id, newStatement);
            } else {
                await bankApi.createBankStatement(newStatement);
            }
            setNewStatement({ logo: "", name: "", description: "" });
            setShowForm(false);
            fetchStatements();
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        try {
            await bankApi.deleteBankStatement(id);
            fetchStatements();
        } catch (err) {
            console.error(err);
        }
    };

    const handleEdit = (stmt) => {
        setNewStatement(stmt);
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

    // Фільтрація по назві банку
    const filteredStatements = statements.filter(stmt =>
        stmt.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="p-4">
            <div className="flex justify-between items-center mb-2">
                <h2 className="text-xl font-bold">Виписки банків</h2>
                <button
                    onClick={() => {
                        setShowForm(prev => !prev);
                        setNewStatement({ logo: "", name: "", description: "" });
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
                        name="logo"
                        placeholder="Логотип (URL)"
                        value={newStatement.logo}
                        onChange={handleChange}
                        className="border p-2 rounded w-full"
                    />
                    <input
                        type="text"
                        name="name"
                        placeholder="Назва"
                        value={newStatement.name}
                        onChange={handleChange}
                        className="border p-2 rounded w-full"
                    />
                    <textarea
                        name="description"
                        placeholder="Опис (текст)"
                        value={newStatement.description}
                        onChange={handleChange}
                        className="border p-2 rounded w-full h-40"
                    />
                    <button
                        onClick={handleCreateOrUpdate}
                        className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 mt-2"
                    >
                        {newStatement._id ? "Зберегти" : "Додати"}
                    </button>
                </div>
            )}

            {/* Пошук */}
            <input
                type="text"
                placeholder="Пошук по назві банку"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="p-2 border rounded mb-4 w-full"
            />

            {/* Список */}
            <div className="flex flex-col gap-4">
                {filteredStatements.map(stmt => (
                    <div key={stmt._id} className="border p-3 rounded shadow-sm flex flex-col gap-2">
                        <div
                            className="flex items-center gap-4 cursor-pointer"
                            onClick={() => setExpandedId(expandedId === stmt._id ? null : stmt._id)}
                        >
                            {stmt.logo && <img src={stmt.logo} alt={stmt.name} className="h-20 w-40 object-contain rounded" />}
                            <h3 className="font-semibold text-lg">{stmt.name}</h3>

                            {/* Контейнер для кнопок */}
                            <div className="ml-auto flex gap-2">
                                <button
                                    onClick={(e) => { e.stopPropagation(); handleEdit(stmt); }}
                                    className="text-blue-600 hover:underline"
                                >
                                    Редагувати
                                </button>
                                <button
                                    onClick={(e) => { e.stopPropagation(); handleDelete(stmt._id); }}
                                    className="text-red-600 hover:underline"
                                >
                                    Видалити
                                </button>
                            </div>
                        </div>

                        {expandedId === stmt._id && stmt.description && (
                            <div
                                className={`border p-2 rounded cursor-pointer whitespace-pre-line transition-colors duration-300
                                    ${copiedId === stmt._id ? "bg-green-200/50" : "hover:bg-gray-100"}`}
                                title="Клік, щоб скопіювати"
                                onClick={() => handleCopy(stmt.description, stmt._id)}
                            >
                                {stmt.description}
                            </div>
                        )}

                        {copiedId === stmt._id && (
                            <span className="text-green-700 font-medium text-sm">Скопійовано!</span>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
