import React, { useState, useEffect } from "react";

export default function ActionForm({ mode, payload, events, onCancel, onSave }) {
    const [eventId, setEventId] = useState(payload?.event ? (payload.event._id || payload.event) : (events[0]?._id || ""));
    const [stepNumber, setStepNumber] = useState(payload?.stepNumber || 1);
    const [actionType, setActionType] = useState(payload?.actionType || "text");
    const [description, setDescription] = useState(payload?.description || "");
    const [content, setContent] = useState(payload?.content || "");

    // Автоподстановка шага при создании нового действия
    useEffect(() => {
        if (mode === "create" && payload?.existingSteps?.length) {
            const maxStep = Math.max(...payload.existingSteps.map(s => s.stepNumber));
            setStepNumber(maxStep + 1);
        }
    }, [mode, payload]);

    return (
        <div>
            <h3 className="text-lg font-semibold mb-3">{mode === "create" ? "Новое действие" : "Редактировать действие"}</h3>
            <div className="space-y-3">
                <label>
                    <div className="text-sm mb-1">Событие</div>
                    <select value={eventId} onChange={e => setEventId(e.target.value)} className="w-full p-2 border rounded">
                        {events.map(ev => <option key={ev._id} value={ev._id}>{ev.name}</option>)}
                    </select>
                </label>

                <label>
                    <div className="text-sm mb-1">Номер шага</div>
                    <input
                        type="number"
                        value={stepNumber}
                        onChange={e => setStepNumber(Number(e.target.value))}
                        className="w-full p-2 border rounded"
                    />
                </label>

                <label>
                    <div className="text-sm mb-1">Тип действия</div>
                    <select value={actionType} onChange={e => setActionType(e.target.value)} className="w-full p-2 border rounded">
                        <option value="text">text</option>
                        <option value="gif">gif</option>
                    </select>
                </label>

                <label>
                    <div className="text-sm mb-1">Описание (опционально)</div>
                    <input value={description} onChange={e => setDescription(e.target.value)} className="w-full p-2 border rounded" />
                </label>

                <label>
                    <div className="text-sm mb-1">Content</div>
                    <textarea value={content} onChange={e => setContent(e.target.value)} className="w-full p-2 border rounded" rows={4}></textarea>
                </label>

                <div className="flex justify-end gap-2">
                    <button className="px-3 py-1 rounded border" onClick={onCancel}>Отмена</button>
                    <button
                        className="px-3 py-1 rounded bg-blue-600 text-white"
                        onClick={() => onSave({
                            event: eventId,
                            stepNumber,
                            actionType,
                            description: description.trim(),
                            content: content.trim(),
                        })}
                    >
                        {mode === "create" ? "Создать" : "Сохранить"}
                    </button>
                </div>
            </div>
        </div>
    );
}
