import React, { useState } from "react";

export default function EventForm({ mode, payload, groups, onCancel, onSave }) {
    const [name, setName] = useState(payload?.name || "");
    const [group, setGroup] = useState(payload?.group ? (payload.group._id || payload.group) : (groups[0]?._id || ""));

    return (
        <div>
            <h3 className="text-lg font-semibold mb-3">{mode === "create" ? "Новое событие" : "Редактировать событие"}</h3>
            <div className="space-y-3">
                <label className="block">
                    <div className="text-sm mb-1">Название</div>
                    <input value={name} onChange={(e) => setName(e.target.value)} className="w-full p-2 border rounded" />
                </label>
                <label className="block">
                    <div className="text-sm mb-1">Группа</div>
                    <select value={group} onChange={(e) => setGroup(e.target.value)} className="w-full p-2 border rounded">
                        {groups.map(g => <option key={g._id} value={g._id}>{g.name}</option>)}
                    </select>
                </label>

                <div className="flex justify-end gap-2">
                    <button className="px-3 py-1 rounded border" onClick={onCancel}>Отмена</button>
                    <button className="px-3 py-1 rounded bg-blue-600 text-white" onClick={() => onSave({ name: name.trim(), group })}>{mode === "create" ? "Создать" : "Сохранить"}</button>
                </div>
            </div>
        </div>
    );
}
