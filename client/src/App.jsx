// App.jsx
import React, { useState, useEffect } from "react";
import Dashboard from "./pages/Dashboard";
import { SunIcon, MoonIcon } from "@heroicons/react/24/outline";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

export default function App() {
  // === Theme ===
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("darkMode");
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  const toggleTheme = () => setDarkMode(prev => !prev);

  // === Pinned scenarios ===
  const [pinnedScenarios, setPinnedScenarios] = useState(() => {
    const saved = localStorage.getItem("pinnedScenarios");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("pinnedScenarios", JSON.stringify(pinnedScenarios));
  }, [pinnedScenarios]);

  const handlePinScenario = (scenario) => {
    setPinnedScenarios(prev => {
      const isPinned = prev.some(s => s._id === scenario._id);
      return isPinned
        ? prev.filter(s => s._id !== scenario._id)
        : [...prev, scenario];
    });
  };

  // === Drag & Drop ===
  const handleDragEnd = (result) => {
    if (!result.destination) return;
    const newPinned = Array.from(pinnedScenarios);
    const [moved] = newPinned.splice(result.source.index, 1);
    newPinned.splice(result.destination.index, 0, moved);
    setPinnedScenarios(newPinned);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-100 text-gray-900 dark:bg-gray-900 dark:text-gray-100">
      {/* HEADER */}
      <header className="bg-gray-800 text-white p-4 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <div>
            <h3>
              <a
                href="https://t.me/matorchik1"
                className="text-yellow-400 hover:text-yellow-300 transition"
                target="_blank"
                rel="noopener noreferrer"
              >
                © Matorchik
              </a>, 2025 рік
            </h3>
            <h1 className="text-3xl font-bold">Support-Helper</h1>
          </div>
          <button
            onClick={toggleTheme}
            className="p-2 rounded hover:bg-gray-700 transition"
          >
            {darkMode
              ? <SunIcon className="h-6 w-6 text-yellow-400" />
              : <MoonIcon className="h-6 w-6 text-gray-200" />}
          </button>
        </div>
      </header>

      {/* MAIN */}
      <main className="flex-1 flex my-4 px-2 overflow-hidden">
        <div className="flex-1 overflow-auto p-2">
          <Dashboard
            darkMode={darkMode}
            pinnedScenarios={pinnedScenarios}
            onPinScenario={handlePinScenario}
          />
        </div>

        {pinnedScenarios.length > 0 && (
          <DragDropContext onDragEnd={handleDragEnd}>
            <Droppable droppableId="pinnedScenarios">
              {(provided) => (
                <div
                  className="w-80 border-l p-2 overflow-auto bg-gray-50 dark:bg-gray-800 dark:border-gray-700"
                  {...provided.droppableProps}
                  ref={provided.innerRef}
                >
                  <h2 className="font-semibold mb-2">Закріплені сценарії</h2>

                  {pinnedScenarios.map((s, index) => (
                    <Draggable key={s._id} draggableId={s._id} index={index}>
                      {(provided) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          className="flex justify-between items-start mb-2 p-2 border rounded shadow-sm cursor-move bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                        >
                          <div>
                            <h4 className="font-semibold">{s.name}</h4>
                            <ul className="list-disc list-inside mt-1">
                              {s.templates?.map(tpl => (
                                <li key={tpl._id}>
                                  <span className="font-semibold">{tpl.name}</span>
                                  {tpl.description && (
                                    <span className="text-gray-600 dark:text-gray-300 ml-1">
                                      - {tpl.description}
                                    </span>
                                  )}
                                </li>
                              ))}
                              {(!s.templates || s.templates.length === 0) && (
                                <li className="text-gray-500 dark:text-gray-400">
                                  Шаблонів немає
                                </li>
                              )}
                            </ul>
                          </div>

                          <button
                            onClick={() => handlePinScenario(s)}
                            className="text-red-600 hover:underline ml-2"
                          >
                            ×
                          </button>
                        </div>
                      )}
                    </Draggable>
                  ))}

                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>
        )}
      </main>

      {/* FOOTER */}
      <footer className="bg-gray-800 text-white p-4 mt-auto shadow-inner">
        <div className="container mx-auto text-center">
          <h3>
            <a
              href="https://t.me/matorchik1"
              className="text-yellow-400 hover:text-yellow-300 transition"
              target="_blank"
              rel="noopener noreferrer"
            >
              Matorchik
            </a>
          </h3>
          © 2025 Support-Helper. Всі права захищені.
        </div>
      </footer>
    </div>
  );
}
