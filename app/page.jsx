"use client";
import React, { useEffect, useState } from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from "recharts";

export default function TourDashboard() {
  const [tours, setTours] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [status, setStatus] = useState("All");
  const [search, setSearch] = useState("");

  const SHEET_URL =
    "https://docs.google.com/spreadsheets/d/1lDYqdQJ_SBiJ7I1feX55XzcnpYNcXav7E74CQP_FPQ8/gviz/tq?tqx=out:csv&sheet=Travel%20Data";

  useEffect(() => {
    fetch(SHEET_URL)
      .then((r) => r.text())
      .then((csv) => {
        const lines = csv.split("\n").slice(1);
        const data = lines
          .map((r) => r.split(","))
          .filter((r) => r.length >= 8)
          .map(([id, group, place, start, end, days, travelers, status]) => ({
            id,
            group,
            place,
            start,
            end,
            days: Number(days),
            travelers: Number(travelers),
            status,
          }));
        setTours(data);
        setFiltered(data);
      });
  }, []);

  useEffect(() => {
    let d = tours;
    if (status !== "All") d = d.filter((t) => t.status === status);
    if (search)
      d = d.filter(
        (t) =>
          t.group.toLowerCase().includes(search.toLowerCase()) ||
          t.place.toLowerCase().includes(search.toLowerCase())
      );
    setFiltered(d);
  }, [status, search, tours]);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">🌍 Upcoming Tour Dashboard</h1>

      <div className="flex flex-wrap justify-center gap-4 mb-6">
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="p-2 border rounded-md"
        >
          <option value="All">All</option>
          <option value="Upcoming">Upcoming</option>
          <option value="Ongoing">Ongoing</option>
          <option value="Completed">Completed</option>
        </select>

        <input
          type="text"
          placeholder="Search by Group or Destination..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="p-2 border rounded-md w-64"
        />
      </div>

      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 text-left">Group</th>
              <th className="p-2 text-left">Destination</th>
              <th className="p-2 text-left">Start</th>
              <th className="p-2 text-left">End</th>
              <th className="p-2 text-center">Days</th>
              <th className="p-2 text-center">Travelers</th>
              <th className="p-2 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((t) => (
              <tr key={t.id} className="border-t hover:bg-gray-50">
                <td className="p-2">{t.group}</td>
                <td className="p-2">{t.place}</td>
                <td className="p-2">{t.start}</td>
                <td className="p-2">{t.end}</td>
                <td className="p-2 text-center">{t.days}</td>
                <td className="p-2 text-center">{t.travelers}</td>
                <td
                  className={`p-2 font-medium ${
                    t.status === "Upcoming"
                      ? "text-green-600"
                      : t.status === "Ongoing"
                      ? "text-blue-600"
                      : "text-gray-500"
                  }`}
                >
                  {t.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-10 bg-white p-4 rounded-lg shadow">
        <h2 className="text-center font-semibold mb-3">📊 Travelers by Destination</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={filtered}>
            <XAxis dataKey="place" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="travelers" fill="#4f46e5" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
