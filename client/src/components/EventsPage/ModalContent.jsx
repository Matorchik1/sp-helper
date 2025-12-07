import React from "react";
import GroupForm from "./GroupForm";
import EventForm from "./EventForm";
import ActionForm from "./ActionForm";

export default function ModalContent({ modal, groups, events, onCancel, onSave }) {
    const { type, mode, payload } = modal;

    if (mode === "delete") {
        return (
            <div>
                <h3 className="text-lg font-semibold mb-3">Подтвердите удаление</h3>
                <p className="mb-4">Вы уверены, что хотите удалить {type} "{payload && (payload.name || payload.content || payload.stepNumber)}" ?</p>
                <div className="flex justify-end gap-2">
                    <button className="px-3 py-1 rounded border" onClick={onCancel}>Отмена</button>
                    <button className="px-3 py-1 rounded bg-red-600 text-white" onClick={() => onSave({})}>Удалить</button>
                </div>
            </div>
        );
    }

    if (type === "group") return <GroupForm mode={mode} payload={payload} onCancel={onCancel} onSave={onSave} />;
    if (type === "event") return <EventForm mode={mode} payload={payload} groups={groups} onCancel={onCancel} onSave={onSave} />;
    if (type === "action") return <ActionForm mode={mode} payload={payload} events={events} onCancel={onCancel} onSave={onSave} />;

    return null;
}
