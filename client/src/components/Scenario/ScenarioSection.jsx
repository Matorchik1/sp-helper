import React, { useState } from "react";
import ScenarioForm from "./ScenarioForm";
import ScenarioList from "./ScenarioList";

export default function ScenarioSection({
    scenarios,
    templates,
    onCreate,
    onUpdate,
    onDelete,
    darkMode,
    pinnedScenarios,
    onPinScenario
}) {
    const [showForm, setShowForm] = useState(false);
    const [editing, setEditing] = useState(null);

    const handleAddClick = () => {
        setEditing(null);
        setShowForm(prev => !prev);
    };

    const handleSubmit = async (sc) => {
        if (editing) await onUpdate(editing._id, sc);
        else await onCreate(sc);
        setShowForm(false);
    };

    const handleEdit = (sc) => {
        setEditing(sc);
        setShowForm(true);
    };

    return (
        <div className="p-2 border rounded mb-4">
            <div className="flex justify-between items-center mb-2">
                <h2 className="text-xl font-semibold">Сценарії</h2>
                <button
                    onClick={handleAddClick}
                    className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                >
                    {showForm ? "Закрити" : "Додати"}
                </button>
            </div>

            {showForm && (
                <ScenarioForm
                    onSubmit={handleSubmit}
                    initialData={editing}
                    templates={templates}
                    darkMode={darkMode}
                />
            )}

            <ScenarioList
                scenarios={scenarios}
                onDelete={onDelete}
                onEdit={handleEdit}
                onPinScenario={onPinScenario}
                pinnedScenarios={pinnedScenarios}
            />
        </div>
    );
}