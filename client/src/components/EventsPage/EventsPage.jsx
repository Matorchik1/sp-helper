import React, { useEffect, useState } from "react";
import { getGroups, getEvents, getActions, createOrUpdateGroup, createOrUpdateEvent, createOrUpdateAction, deleteGroup, deleteEvent, deleteAction } from "../../api/eventApi";
import Modal from "./Modal";
import ModalContent from "./ModalContent";

export default function EventsPage() {
    const [groups, setGroups] = useState([]);
    const [events, setEvents] = useState([]);
    const [actions, setActions] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const [openEventId, setOpenEventId] = useState(null);
    const [modal, setModal] = useState({ open: false, type: null, mode: null, payload: null });

    useEffect(() => { fetchAll(); }, []);

    async function fetchAll() {
        setLoading(true); setError(null);
        try {
            const [g, e, a] = await Promise.all([getGroups(), getEvents(), getActions()]);
            setGroups(g); setEvents(e); setActions(a);
        } catch (err) {
            setError(err.message || String(err));
        } finally {
            setLoading(false);
        }
    }

    function openModalHandler(type, mode, payload = null) {
        setModal({ open: true, type, mode, payload });
    }

    function closeModalHandler() {
        setModal({ open: false, type: null, mode: null, payload: null });
    }

    function getGroupNameById(id) {
        const g = groups.find(x => String(x._id) === String(id));
        return g ? g.name : "(без группы)";
    }

    return (
        <div className="p-6 max-w-6xl mx-auto text-black">
            <header className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-semibold text-white">Events — управление</h1>
                <div className="flex gap-2">
                    <button className="px-4 py-2 rounded bg-blue-600 text-white" onClick={() => openModalHandler("group", "create")}>Новая группа</button>
                    <button className="px-4 py-2 rounded bg-green-600 text-white" onClick={() => openModalHandler("event", "create")}>Новое событие</button>
                    <button className="px-4 py-2 rounded bg-indigo-600 text-white" onClick={() => openModalHandler("action", "create")}>Новое действие</button>
                </div>
            </header>

            {loading && <p>Загрузка...</p>}
            {error && <p className="text-red-600">Ошибка: {error}</p>}

            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Группы */}
                <div className="bg-white shadow rounded p-4">
                    <h2 className="font-medium mb-3">Группы</h2>
                    {groups.length === 0 && <p className="text-sm text-gray-500">Группы отсутствуют</p>}
                    <ul className="space-y-2">
                        {groups.map(g => (
                            <li key={g._id} className="flex items-center justify-between border p-2 rounded">
                                <div className="flex items-center gap-3">
                                    <div style={{ background: g.color }} className="w-6 h-6 rounded"></div>
                                    <div>
                                        <div className="font-semibold">{g.name}</div>
                                        <div className="text-xs text-gray-500">Создано: {new Date(g.createdAt).toLocaleString()}</div>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <button className="text-sm px-2 py-1 rounded border" onClick={() => openModalHandler("group", "edit", g)}>Ред.</button>
                                    <button className="text-sm px-2 py-1 rounded border text-red-600" onClick={() => openModalHandler("group", "delete", g)}>Удал.</button>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* События */}
                <div className="bg-white shadow rounded p-4">
                    <h2 className="font-medium mb-3">События</h2>
                    {events.length === 0 && <p className="text-sm text-gray-500">Событий нет</p>}
                    <div className="space-y-3">
                        {events.map(ev => {
                            const evActions = actions
                                .filter(a => String(a.event._id || a.event) === String(ev._id))
                                .sort((x, y) => x.stepNumber - y.stepNumber);
                            const isOpen = openEventId === String(ev._id);

                            return (
                                <div key={ev._id} className="border rounded overflow-hidden">
                                    <div className="flex items-center justify-between p-3 hover:bg-gray-50 cursor-pointer" onClick={() => setOpenEventId(isOpen ? null : String(ev._id))}>
                                        <div>
                                            <div className="font-semibold">{ev.name}</div>
                                            <div className="text-xs text-gray-500">Группа: {getGroupNameById(ev.group && (ev.group._id || ev.group))}</div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <div className="text-xs text-gray-500 mr-2">{evActions.length} шаг(ов)</div>
                                            <button className="text-sm px-2 py-1 rounded border" onClick={e => { e.stopPropagation(); openModalHandler("event", "edit", ev) }}>Ред.</button>
                                            <button className="text-sm px-2 py-1 rounded border text-red-600" onClick={e => { e.stopPropagation(); openModalHandler("event", "delete", ev) }}>Удал.</button>
                                        </div>
                                    </div>

                                    {isOpen && (
                                        <div className="p-3 border-t bg-gray-50">
                                            <div className="flex items-center justify-between mb-3">
                                                <div className="font-medium">Действия по шагам</div>
                                                <button className="text-sm px-2 py-1 rounded mr-2 border" onClick={() => openModalHandler("action", "create", { event: ev._id })}>Добавить действие</button>
                                            </div>
                                            {evActions.length === 0 && <p className="text-sm text-gray-500">Действий пока нет</p>}
                                            <ol className="space-y-2">
                                                {evActions.map(a => (
                                                    <li key={a._id} className="border rounded p-2 bg-white flex justify-between items-start">
                                                        <div>
                                                            <div className="text-sm font-medium">Шаг {a.stepNumber} — {a.actionType}</div>
                                                            {a.description && <div className="text-xs text-gray-600 mt-1">{a.description}</div>}
                                                            <div className="text-xs text-gray-700 mt-2">{a.content}</div>
                                                            <div className="text-xs text-gray-400 mt-1">создан: {new Date(a.createdAt).toLocaleString()}</div>
                                                        </div>
                                                        <div className="flex flex-col gap-2 ml-4">
                                                            <button className="text-sm px-2 py-1 rounded border" onClick={() => openModalHandler("action", "edit", a)}>Ред.</button>
                                                            <button className="text-sm px-2 py-1 rounded border text-red-600" onClick={() => openModalHandler("action", "delete", a)}>Удал.</button>
                                                        </div>
                                                    </li>
                                                ))}
                                            </ol>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {modal.open && (
                <Modal onClose={closeModalHandler}>
                    <ModalContent
                        modal={modal}
                        groups={groups}
                        events={events}
                        onCancel={closeModalHandler}
                        onSave={async (payload) => {
                            try {
                                if (modal.type === "group") {
                                    if (modal.mode === "create") await createOrUpdateGroup(payload);
                                    if (modal.mode === "edit") await createOrUpdateGroup(payload, modal.payload._id);
                                    if (modal.mode === "delete") await deleteGroup(modal.payload._id);
                                }
                                if (modal.type === "event") {
                                    if (modal.mode === "create") await createOrUpdateEvent(payload);
                                    if (modal.mode === "edit") await createOrUpdateEvent(payload, modal.payload._id);
                                    if (modal.mode === "delete") await deleteEvent(modal.payload._id);
                                }
                                if (modal.type === "action") {
                                    if (modal.mode === "create") {
                                        const nextStep = actions
                                            .filter(a => String(a.event._id || a.event) === String(payload.event))
                                            .reduce((max, a) => Math.max(max, a.stepNumber), 0) + 1;
                                        await createOrUpdateAction({ ...payload, stepNumber: nextStep });
                                    }
                                    if (modal.mode === "edit") await createOrUpdateAction(payload, modal.payload._id);
                                    if (modal.mode === "delete") await deleteAction(modal.payload._id);
                                }
                                closeModalHandler();
                                await fetchAll();
                            } catch (err) {
                                alert("Ошибка: " + (err.message || err));
                            }
                        }}
                    />
                </Modal>
            )}
        </div>
    );
}
