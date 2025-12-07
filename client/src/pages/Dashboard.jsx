import React, { useState, useEffect } from "react";

// Секції
import TemplatesNavigation from "../components/Template/TemplatesNavigation";
import ScenarioSection from "../components/Scenario/ScenarioSection";
import HashtagSection from "../components/Hashtag/HashtagSection";
import DateTransformer from "../components/Utils/DateTransformer";
import BankStatements from "../components/Utils/BankStatements";
import NameSection from "../components/Utils/NameSection";
import SiteSection from "../components/Utils/SiteSection";
import HighlightWordSection from "../components/Utils/HighlightWordSection";
import SRReactionSection from "../components/SR/SRReactionSection";

import EventsPage from "../components/EventsPage/EventsPage";   // <-- НОВЫЙ ИМПОРТ

// API
import * as categoryApi from "../api/categoryApi";
import * as templateApi from "../api/templateApi";
import * as scenarioApi from "../api/scenarioApi";
import * as hashtagApi from "../api/hashtagApi";

export default function Dashboard({ darkMode, pinnedScenarios, onPinScenario }) {
    const [activeTab, setActiveTab] = useState("categories");

    const [categories, setCategories] = useState([]);
    const [templates, setTemplates] = useState([]);
    const [scenarios, setScenarios] = useState([]);
    const [hashtags, setHashtags] = useState([]);

    // ==================== FETCH DATA ====================
    const fetchCategories = async () => { const { data } = await categoryApi.getCategories(); setCategories(data); };
    const fetchTemplates = async () => { const { data } = await templateApi.getTemplates(); setTemplates(data); };
    const fetchScenarios = async () => { const { data } = await scenarioApi.getScenarios(); setScenarios(data); };
    const fetchHashtags = async () => { const { data } = await hashtagApi.getHashtags(); setHashtags(data); };

    useEffect(() => {
        fetchCategories();
        fetchTemplates();
        fetchScenarios();
        fetchHashtags();
    }, []);

    // ==================== HANDLERS ====================
    const handleCreate = {
        categories: async (item) => { await categoryApi.createCategory(item); fetchCategories(); },
        templates: async (item) => { await templateApi.createTemplate(item); fetchTemplates(); },
        scenarios: async (item) => { await scenarioApi.createScenario(item); fetchScenarios(); },
        hashtags: async (item) => { await hashtagApi.createHashtag(item); fetchHashtags(); },
    };

    const handleUpdate = {
        categories: async (id, item) => { await categoryApi.updateCategory(id, item); fetchCategories(); },
        templates: async (id, item) => { await templateApi.updateTemplate(id, item); fetchTemplates(); },
        scenarios: async (id, item) => { await scenarioApi.updateScenario(id, item); fetchScenarios(); },
        hashtags: async (id, item) => { await hashtagApi.updateHashtag(id, item); fetchHashtags(); },
    };

    const handleDelete = {
        categories: async (id) => { await categoryApi.deleteCategory(id); fetchCategories(); },
        templates: async (id) => { await templateApi.deleteTemplate(id); fetchTemplates(); },
        scenarios: async (id) => { await scenarioApi.deleteScenario(id); fetchScenarios(); },
        hashtags: async (id) => { await hashtagApi.deleteHashtag(id); fetchHashtags(); },
    };

    return (
        <div className="p-4">
            {/* Tabs */}
            <div className="flex gap-2 mb-4 border-b">

                <button className={`px-3 py-1 ${activeTab === "templates" ? "border-b-2 border-blue-600 font-semibold" : ""}`} onClick={() => setActiveTab("templates")}>Шаблони</button>

                <button className={`px-3 py-1 ${activeTab === "scenarios" ? "border-b-2 border-blue-600 font-semibold" : ""}`} onClick={() => setActiveTab("scenarios")}>Сценарії</button>

                <button className={`px-3 py-1 ${activeTab === "hashtags" ? "border-b-2 border-blue-600 font-semibold" : ""}`} onClick={() => setActiveTab("hashtags")}>Хештеги</button>

                <button className={`px-3 py-1 ${activeTab === "dates" ? "border-b-2 border-blue-600 font-semibold" : ""}`} onClick={() => setActiveTab("dates")}>Робота з датами</button>

                <button className={`px-3 py-1 ${activeTab === "bankStatements" ? "border-b-2 border-blue-600 font-semibold" : ""}`} onClick={() => setActiveTab("bankStatements")}>Виписки банків</button>

                <button className={`px-3 py-1 ${activeTab === "names" ? "border-b-2 border-blue-600 font-semibold" : ""}`} onClick={() => setActiveTab("names")}>Імена</button>

                <button className={`px-3 py-1 ${activeTab === "sites" ? "border-b-2 border-blue-600 font-semibold" : ""}`} onClick={() => setActiveTab("sites")}>Сайти</button>

                <button className={`px-3 py-1 ${activeTab === "highlightWords" ? "border-b-2 border-blue-600 font-semibold" : ""}`} onClick={() => setActiveTab("highlightWords")}>Слова для підсвітки</button>

                <button className={`px-3 py-1 ${activeTab === "sr" ? "border-b-2 border-blue-600 font-semibold" : ""}`} onClick={() => setActiveTab("sr")}>SR Реакції</button>

                {/* ▼▼▼ НОВА ВКЛАДКА ▼▼▼ */}
                <button
                    className={`px-3 py-1 ${activeTab === "events" ? "border-b-2 border-blue-600 font-semibold" : ""}`}
                    onClick={() => setActiveTab("events")}
                >
                    Події
                </button>
                {/* ▲▲▲ НОВА ВКЛАДКА ▲▲▲ */}
            </div>

            {/* Content */}
            {activeTab === "templates" && (
                <TemplatesNavigation
                    templates={templates}
                    categories={categories}
                    onCreateTemplate={handleCreate.templates}
                    onUpdateTemplate={handleUpdate.templates}
                    onDeleteTemplate={handleDelete.templates}
                    onCreateCategory={handleCreate.categories}
                    onUpdateCategory={handleUpdate.categories}
                    onDeleteCategory={handleDelete.categories}
                    darkMode={darkMode}
                />
            )}

            {activeTab === "scenarios" && (
                <ScenarioSection
                    scenarios={scenarios}
                    templates={templates}
                    onCreate={handleCreate.scenarios}
                    onUpdate={handleUpdate.scenarios}
                    onDelete={handleDelete.scenarios}
                    darkMode={darkMode}
                    pinnedScenarios={pinnedScenarios}
                    onPinScenario={onPinScenario}
                />
            )}

            {activeTab === "hashtags" && (
                <HashtagSection
                    hashtags={hashtags}
                    onCreate={handleCreate.hashtags}
                    onUpdate={handleUpdate.hashtags}
                    onDelete={handleDelete.hashtags}
                    darkMode={darkMode}
                />
            )}

            {activeTab === "dates" && <DateTransformer />}
            {activeTab === "bankStatements" && <BankStatements />}
            {activeTab === "names" && <NameSection />}
            {activeTab === "sites" && <SiteSection />}
            {activeTab === "highlightWords" && <HighlightWordSection />}
            {activeTab === "sr" && <SRReactionSection darkMode={darkMode} />}

            {/* ▼▼▼ ВСТАВЛЕНА НОВА СТОРІНКА ▼▼▼ */}
            {activeTab === "events" && <EventsPage />}
            {/* ▲▲▲ */}
        </div>
    );
}
