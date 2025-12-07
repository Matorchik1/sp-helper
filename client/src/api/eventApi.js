const API_URL = "http://localhost:5001/api";

export async function getGroups() {
    const res = await fetch(`${API_URL}/groups`);
    if (!res.ok) throw new Error(await res.text());
    return res.json();
}

export async function createOrUpdateGroup(data, id) {
    const res = await fetch(`${API_URL}/groups${id ? `/${id}` : ""}`, {
        method: id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
}

export async function deleteGroup(id) {
    const res = await fetch(`${API_URL}/groups/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
}

// Events
export async function getEvents() {
    const res = await fetch(`${API_URL}/events`);
    if (!res.ok) throw new Error(await res.text());
    return res.json();
}

export async function createOrUpdateEvent(data, id) {
    const res = await fetch(`${API_URL}/events${id ? `/${id}` : ""}`, {
        method: id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
}

export async function deleteEvent(id) {
    const res = await fetch(`${API_URL}/events/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
}

// Actions
export async function getActions() {
    const res = await fetch(`${API_URL}/eventActions`);
    if (!res.ok) throw new Error(await res.text());
    return res.json();
}

export async function createOrUpdateAction(data, id) {
    const res = await fetch(`${API_URL}/eventActions${id ? `/${id}` : ""}`, {
        method: id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
}

export async function deleteAction(id) {
    const res = await fetch(`${API_URL}/eventActions/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
}
