import React, { useState, useEffect } from "react";
import * as siteApi from "../../api/siteApi";

export default function SiteSection() {
  const [sites, setSites] = useState([]);
  const [newSite, setNewSite] = useState({ url: "" });
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");

  const fetchSites = async () => {
    try {
      const { data } = await siteApi.getAllSites();
      setSites(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchSites();
  }, []);

  const handleChange = (e) => {
    setNewSite({ ...newSite, [e.target.name]: e.target.value });
  };

  const handleCreateOrUpdate = async () => {
    try {
      if (newSite._id) {
        await siteApi.updateSite(newSite._id, newSite);
      } else {
        await siteApi.createSite(newSite);
      }
      setNewSite({ url: "" });
      setShowForm(false);
      fetchSites();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await siteApi.deleteSite(id);
      fetchSites();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (site) => {
    setNewSite(site);
    setShowForm(true);
  };

  const filteredSites = sites.filter(s =>
    s.url.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-xl font-bold">Дозволені сайти</h2>
        <button
          onClick={() => {
            setShowForm(prev => !prev);
            setNewSite({ url: "" });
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
            name="url"
            placeholder="example.com"
            value={newSite.url}
            onChange={handleChange}
            className="border p-2 rounded w-full"
          />
          <button
            onClick={handleCreateOrUpdate}
            className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 mt-2"
          >
            {newSite._id ? "Зберегти" : "Додати"}
          </button>
        </div>
      )}

      <input
        type="text"
        placeholder="Пошук по сайту"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="p-2 border rounded mb-4 w-full"
      />

      <div className="flex flex-col gap-2">
        {/* Header */}
        <div className="grid grid-cols-[1fr_150px] gap-4 border-b-2 pb-2 font-semibold text-center">
          <div>Сайт</div>
          <div>Дії</div>
        </div>

        {/* Data */}
        {filteredSites.map(s => (
          <div key={s._id} className="grid grid-cols-[1fr_150px] gap-4 border p-2 rounded shadow-sm items-center text-center">
            <div>{s.url}</div>
            <div className="flex justify-center gap-2">
              <button
                onClick={() => handleEdit(s)}
                className="text-blue-600 hover:underline text-sm"
              >
                Редагувати
              </button>
              <button
                onClick={() => handleDelete(s._id)}
                className="text-red-600 hover:underline text-sm"
              >
                Видалити
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
