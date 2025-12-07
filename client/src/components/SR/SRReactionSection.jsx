import React, { useState, useEffect } from "react";
import * as srApi from "../../api/srReactionApi";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

export default function SRReactionSection({ darkMode }) {
    const [chatId, setChatId] = useState("");
    const [reactions, setReactions] = useState([]);

    const [month, setMonth] = useState(() => {
        const saved = localStorage.getItem("srLastMonth");
        return saved ? Number(saved) : 1;
    });

    const [week, setWeek] = useState(() => {
        const saved = localStorage.getItem("srLastWeek");
        return saved ? Number(saved) : 1;
    });

    const [type, setType] = useState(() => {
        const saved = localStorage.getItem("srLastType");
        return saved || "like";
    });

    const handleMonthChange = (e) => {
        const newMonth = Number(e.target.value);
        setMonth(newMonth);
        localStorage.setItem("srLastMonth", newMonth);
    };

    const handleWeekChange = (e) => {
        const newWeek = Number(e.target.value);
        setWeek(newWeek);
        localStorage.setItem("srLastWeek", newWeek);
    };

    const handleTypeChange = (e) => {
        const newType = e.target.value;
        setType(newType);
        localStorage.setItem("srLastType", newType);
    };

    const [srSummary, setSrSummary] = useState({
        srPercent: 0,
        bonus: "",
        points: 0,
        likes: 0,
        dislikes: 0,
        total: 0,
        weekStats: [],
    });

    const thresholds = [
        { level: 5, minPercent: 90, points: 5, bonus: "5: 90%+" },
        { level: 4, minPercent: 87, points: 4, bonus: "4: 87-90%" },
        { level: 3, minPercent: 83, points: 3, bonus: "3: 83-87%" },
        { level: 2, minPercent: 81, points: 2, bonus: "2: 81-83%" },
        { level: 1, minPercent: 0, points: -4.5, bonus: "1: <81%" },
    ];

    const computeSR = (likes, total) => {
        const percent = total ? (likes / total) * 100 : 0;
        let bonus = "",
            points = 0;
        for (let t of thresholds) {
            if (percent >= t.minPercent) {
                bonus = t.bonus;
                points = t.points;
                break;
            }
        }
        return { percent, bonus, points };
    };

    const extractChatId = (input) => {
        const match = input.match(/\/([^\/]+)$/);
        return match ? match[1] : input;
    };

    const fetchReactions = async () => {
        try {
            const { data } = await srApi.getAllReactions();
            const monthReacts = data.filter((r) => r.month === month);
            setReactions(
                monthReacts.sort((a, b) => b.week - a.week)  // <-- по убыванию
            );



            if (monthReacts.length === 0) {
                setSrSummary({
                    srPercent: 0,
                    bonus: "",
                    points: 0,
                    likes: 0,
                    dislikes: 0,
                    total: 0,
                    weekStats: [],
                });
                return;
            }

            const likes = monthReacts.filter((r) => r.type === "like").length;
            const dislikes = monthReacts.filter((r) => r.type === "dislike").length;
            const total = monthReacts.length;

            const { percent, bonus, points } = computeSR(likes, total);

            const weeks = {};
            monthReacts.forEach((r) => {
                if (!weeks[r.week]) weeks[r.week] = { likes: 0, dislikes: 0, total: 0 };
                if (r.type === "like") weeks[r.week].likes++;
                else weeks[r.week].dislikes++;
                weeks[r.week].total++;
            });

            const weekStats = Object.entries(weeks)
                .map(([weekNum, w]) => {
                    const sr = computeSR(w.likes, w.total);
                    return {
                        week: Number(weekNum),
                        likes: w.likes,
                        dislikes: w.dislikes,
                        total: w.total,
                        srPercent: Number(sr.percent.toFixed(2)),
                        bonus: sr.bonus,
                        points: Number(sr.points.toFixed(2)),
                    };
                })
                .sort((a, b) => a.week - b.week); // <-- сортировка недель


            setSrSummary({
                srPercent: Number(percent.toFixed(2)),
                bonus,
                points: Number(points.toFixed(2)),
                likes,
                dislikes,
                total,
                weekStats,
            });
        } catch (err) {
            console.error("Помилка завантаження реакцій:", err);
        }
    };

    useEffect(() => {
        fetchReactions();
    }, [month]);

    const handleCreate = async () => {
        if (!chatId) return alert("Вкажіть Chat ID");
        const cleanChatId = extractChatId(chatId);

        try {
            await srApi.createReaction({ chatId: cleanChatId, type, month, week });
            fetchReactions();
            setChatId("");
        } catch (err) {
            alert("Помилка створення");
        }
    };

    const handleUpdateRecord = async (id, chatIdVal, typeVal, monthVal, weekVal) => {
        const cleanChatId = extractChatId(chatIdVal);

        try {
            await srApi.updateReaction(id, {
                chatId: cleanChatId,
                type: typeVal,
                month: monthVal,
                week: weekVal,
            });
            fetchReactions();
        } catch (err) {
            alert("Помилка оновлення");
        }
    };

    const handleDelete = async (id) => {
        try {
            await srApi.deleteReaction(id);
            fetchReactions();
        } catch (err) {
            alert("Помилка при видаленні");
        }
    };

    // -------------------------
    // 🎨 НОВА КОЛЬОРОВА СХЕМА
    // -------------------------
    const getWeekColor = (sr) => {
        if (sr >= 90) return "bg-green-700 text-white dark:bg-green-600";      // 5
        if (sr >= 87) return "bg-yellow-500 text-white dark:bg-yellow-600";   // 4
        if (sr >= 83) return "bg-orange-500 text-white dark:bg-orange-600";   // 3
        if (sr >= 81) return "bg-red-400 text-white dark:bg-red-500";         // 2
        return "bg-red-700 text-white dark:bg-red-800";                       // 1
    };

    const inputBaseClass = `border p-1 rounded ${darkMode ? "bg-gray-700 text-white border-gray-600" : "bg-white text-black border-gray-300"
        }`;

    const tableClass = `w-full border rounded ${darkMode ? "bg-gray-800 text-white border-gray-700" : "bg-gray-100 text-black border-gray-300"
        }`;

    return (
        <div className={`p-4 border rounded shadow ${darkMode ? "bg-gray-900 text-white" : "bg-white text-black"}`}>
            <h2 className="text-xl font-semibold mb-3">SR Reactions</h2>

            {/* Фільтри */}
            <div className="mb-4 flex gap-3">
                <div>
                    <label>Місяць:</label>
                    <input type="number" value={month} onChange={handleMonthChange} className={inputBaseClass + " w-20"} />
                </div>
                <div>
                    <label>Тиждень:</label>
                    <input type="number" value={week} onChange={handleWeekChange} className={inputBaseClass + " w-20"} />
                </div>
            </div>

            <div className="mb-4 flex gap-2 items-center">
                <input
                    type="text"
                    placeholder="Chat ID"
                    value={chatId}
                    onChange={(e) => setChatId(e.target.value)}
                    className={inputBaseClass + " flex-1"}
                />
                <select value={type} onChange={handleTypeChange} className={inputBaseClass}>
                    <option value="like">Like</option>
                    <option value="dislike">Dislike</option>
                </select>
                <button onClick={handleCreate} className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700">
                    Додати
                </button>
            </div>

            {/* SR Summary */}
            <div className="mb-4">
                <strong>Загальний SR місяця:</strong> {srSummary.srPercent.toFixed(2)}% |{" "}
                <strong>Бонус:</strong> {srSummary.bonus} | <strong>Бали:</strong> {srSummary.points.toFixed(2)}
                <br />
                <strong>Likes:</strong> {srSummary.likes} | <strong>Dislikes:</strong> {srSummary.dislikes}
            </div>

            <div className="flex flex-wrap w-full gap-4">
                {/* Week Stats */}
                <div className="w-2/5 flex flex-col">
                    <h3 className="font-semibold mt-4 mb-2">Статистика по тижнях</h3>
                    {srSummary.weekStats.map((ws) => (
                        <div
                            key={ws.week}
                            className={`p-2 border rounded mb-2 ${getWeekColor(ws.srPercent)}`}
                        >
                            <strong>Тиждень {ws.week}:</strong>
                            <br />
                            Likes: {ws.likes} | Dislikes: {ws.dislikes} | Total: {ws.total}
                            <br />
                            SR: {ws.srPercent.toFixed(2)}% | Бонус: {ws.bonus} | Бали: {ws.points.toFixed(2)}
                        </div>
                    ))}
                </div>

                {/* Chart */}
                <div className="w-1/2 flex flex-col">
                    <h3 className="font-semibold mt-4 mb-2">Графік SR по тижнях</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart
                            data={srSummary.weekStats}
                            margin={{ top: 5, right: 20, bottom: 5, left: 0 }}
                        >
                            <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? "#555" : "#ccc"} />
                            <XAxis dataKey="week" stroke={darkMode ? "#fff" : "#000"} />
                            <YAxis stroke={darkMode ? "#fff" : "#000"} domain={[0, 100]} />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: darkMode ? "#1f2937" : "#fff",
                                    border: "none",
                                    color: darkMode ? "#fff" : "#000",
                                }}
                                formatter={(value) => value.toFixed(2) + "%"}
                            />
                            <Line
                                type="monotone"
                                dataKey="srPercent"
                                stroke="#4ade80"
                                strokeWidth={3}
                                dot={{ r: 4 }}
                                activeDot={{ r: 6 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Table */}
            <table className={tableClass + " mt-4"}>
                <thead>
                    <tr>
                        <th className="border p-1">Chat ID</th>
                        <th className="border p-1">Тип</th>
                        <th className="border p-1">Місяць</th>
                        <th className="border p-1">Тиждень</th>
                        <th className="border p-1">SR місяць %</th>
                        <th className="border p-1">Бонус місяць</th>
                        <th className="border p-1">Бали місяць</th>
                        <th className="border p-1">Дія</th>
                    </tr>
                </thead>
                <tbody>
                    {(() => {
                        // Группировка по week
                        const grouped = reactions.reduce((acc, r) => {
                            if (!acc[r.week]) acc[r.week] = [];
                            acc[r.week].push(r);
                            return acc;
                        }, {});

                        // Сортировка недель по возрастанию
                        const sortedWeeks = Object.keys(grouped).sort((a, b) => b - a);

                        return sortedWeeks.map((weekKey) => (
                            <React.Fragment key={weekKey}>
                                {/* Заголовок группы */}
                                <tr className={darkMode ? "bg-gray-600 text-white font-bold" : "bg-gray-300 text-black font-bold"}>
                                    <td className="border p-1" colSpan={8}>Тиждень: {weekKey}</td>
                                </tr>
                                {/* Строки группы */}
                                {grouped[weekKey].map((r) => (
                                    <tr key={r._id} className={darkMode ? "bg-gray-700 text-white" : "bg-white text-black"}>
                                        <td className="border p-1">
                                            <input
                                                type="text"
                                                value={r.chatId}
                                                onChange={(e) =>
                                                    setReactions((prev) =>
                                                        prev.map((x) => (x._id === r._id ? { ...x, chatId: e.target.value } : x))
                                                    )
                                                }
                                                className={inputBaseClass + " w-full"}
                                            />
                                        </td>
                                        <td className="border p-1">
                                            <select
                                                value={r.type}
                                                onChange={(e) =>
                                                    setReactions((prev) =>
                                                        prev.map((x) => (x._id === r._id ? { ...x, type: e.target.value } : x))
                                                    )
                                                }
                                                className={inputBaseClass + " w-full"}
                                            >
                                                <option value="like">Like</option>
                                                <option value="dislike">Dislike</option>
                                            </select>
                                        </td>
                                        <td className="border p-1">
                                            <input
                                                type="number"
                                                value={r.month}
                                                onChange={(e) =>
                                                    setReactions((prev) =>
                                                        prev.map((x) =>
                                                            x._id === r._id ? { ...x, month: Number(e.target.value) } : x
                                                        )
                                                    )
                                                }
                                                className={inputBaseClass + " w-full"}
                                            />
                                        </td>
                                        <td className="border p-1">
                                            <input
                                                type="number"
                                                value={r.week}
                                                onChange={(e) =>
                                                    setReactions((prev) =>
                                                        prev.map((x) => (x._id === r._id ? { ...x, week: Number(e.target.value) } : x))
                                                    )
                                                }
                                                className={inputBaseClass + " w-full"}
                                            />
                                        </td>
                                        <td className="border p-1">{r.monthSrPercent?.toFixed(2)}</td>
                                        <td className="border p-1">{r.monthBonus}</td>
                                        <td className="border p-1">{r.monthPoints?.toFixed(2)}</td>
                                        <td className="border p-1 flex gap-1">
                                            <button
                                                className="px-2 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
                                                onClick={() =>
                                                    handleUpdateRecord(r._id, r.chatId, r.type, r.month, r.week)
                                                }
                                            >
                                                Оновити
                                            </button>
                                            <button
                                                className="px-2 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                                                onClick={() => handleDelete(r._id)}
                                            >
                                                Видалити
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </React.Fragment>
                        ));
                    })()}
                </tbody>

            </table>
        </div>
    );
}
