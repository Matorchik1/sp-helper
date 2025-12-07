import React, { useState } from "react";

export default function GroupForm({ mode, payload, onCancel, onSave }) {
    const [name, setName] = useState(payload?.name || "");
    const [color, setColor] = useState(payload?.color || "#3b82f6");

    return (
        <div>
            <h3 className="text-lg font-semibold mb-3">{mode === "create" ? "Новая группа" : "Редактировать группу"}</h3>
            <div className="space-y-3">
                <label className="block">
                    <div className="text-sm mb-1">Название</div>
                    <input value={name} onChange={(e) => setName(e.target.value)} className="w-full p-2 border rounded" />
                </label>
                <label className="block">
                    <div className="text-sm mb-1">Цвет</div>
                    <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="w-12 h-8 p-0 border rounded cursor-pointer" />
                </label>

                <div className="flex justify-end gap-2">
                    <button className="px-3 py-1 rounded border" onClick={onCancel}>Отмена</button>
                    <button className="px-3 py-1 rounded bg-blue-600 text-white" onClick={() => onSave({ name: name.trim(), color: color.trim() })}>{mode === "create" ? "Создать" : "Сохранить"}</button>
                </div>
            </div>
        </div>
    );
}
