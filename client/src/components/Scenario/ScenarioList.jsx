import React, { useState } from "react";

export default function ScenarioList({ scenarios = [], onEdit, onDelete, onPinScenario, pinnedScenarios }) {
    const [search, setSearch] = useState("");
    const [expanded, setExpanded] = useState({}); // { [scenarioId]: true/false }

    const filteredScenarios = scenarios.filter(s =>
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.templates?.some(tpl =>
            tpl.name.toLowerCase().includes(search.toLowerCase()) ||
            tpl.description?.toLowerCase().includes(search.toLowerCase())
        )
    );

    const isPinned = (sc) => pinnedScenarios?.some(s => s._id === sc._id);

    const toggleExpand = (id) => {
        setExpanded(prev => ({ ...prev, [id]: !prev[id] }));
    };

    return (
        <div className="flex flex-col gap-4">
            <input
                type="text"
                placeholder="Пошук сценарію або шаблону"
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="p-2 border rounded mb-4"
            />

            {filteredScenarios.map(scenario => (
                <div key={scenario._id} className="border p-3 rounded shadow-sm flex flex-col gap-2">
                    <div className="flex justify-between items-center cursor-pointer" onClick={() => toggleExpand(scenario._id)}>
                        <h3 className="text-lg font-semibold">{scenario.name}</h3>
                        <div className="flex gap-2">
                            {onEdit && (
                                <button
                                    className="text-blue-600 hover:underline"
                                    onClick={(e) => { e.stopPropagation(); onEdit(scenario); }}
                                >
                                    Редагувати
                                </button>
                            )}
                            {onDelete && (
                                <button
                                    className="text-red-600 hover:underline"
                                    onClick={(e) => { e.stopPropagation(); onDelete(scenario._id); }}
                                >
                                    Видалити
                                </button>
                            )}
                            {onPinScenario && (
                                <button
                                    className={`hover:underline ${isPinned(scenario) ? "text-red-600" : "text-green-600"}`}
                                    onClick={(e) => { e.stopPropagation(); onPinScenario(scenario); }}
                                >
                                    {isPinned(scenario) ? "Відкріпити" : "Закріпити"}
                                </button>
                            )}
                        </div>
                    </div>

                    {expanded[scenario._id] && (
                        <div className="mt-2">
                            <span className="font-medium">Шаблони:</span>
                            <ul className="list-disc list-inside mt-1">
                                {scenario.templates?.map(tpl => (
                                    <li key={tpl._id} className="mb-1">
                                        <span className="font-semibold">{tpl.name}</span>
                                        {tpl.description && (
                                            <span className="text-gray-600 ml-1">- {tpl.description}</span>
                                        )}
                                    </li>
                                ))}
                                {(!scenario.templates || scenario.templates.length === 0) && (
                                    <li className="text-gray-500">Шаблонів немає</li>
                                )}
                            </ul>
                        </div>
                    )}
                </div>
            ))}

            {filteredScenarios.length === 0 && (
                <p className="text-gray-500">Сценарії не знайдено</p>
            )}
        </div>
    );
}
