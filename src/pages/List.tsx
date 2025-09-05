import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";
import type { Portfolio } from "../types";

export default function List() {
  const [items, setItems] = useState<Portfolio[]>([]);
  const [skill, setSkill] = useState("");
  const [role, setRole] = useState("");
  const [q, setQ] = useState("");

  async function fetchData(params?: {
    skill?: string;
    role?: string;
    q?: string;
  }) {
    const sp = new URLSearchParams();
    if (params?.skill) sp.set("skill", params.skill);
    if (params?.role) sp.set("role", params.role);
    if (params?.q) sp.set("q", params.q);
    const res = await api.get<{ data: Portfolio[] }>(
      `/api/portfolios${sp.toString() ? `?${sp.toString()}` : ""}`
    );
    setItems(res.data);
  }

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-10 px-4">
      {/* Filter Card */}
      <div className="card bg-white rounded-2xl shadow-md p-6 max-w-5xl mx-auto mb-10">
        <h2 className="text-xl font-bold text-purple-600 mb-4">Filter Profiles</h2>
        <div className="grid md:grid-cols-4 gap-4">
          <input
            className="input w-full border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400"
            placeholder="Filter by Skill (e.g., React)"
            value={skill}
            onChange={(e) => setSkill(e.target.value)}
          />
          <input
            className="input w-full border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400"
            placeholder="Filter by Role (e.g., developer)"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          />
          <input
            className="input w-full border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400"
            placeholder="Search name/bio"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <button
            className="btn bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-6 py-2 rounded-lg shadow-md hover:opacity-90 transition"
            onClick={() => fetchData({ skill, role, q })}
          >
            Apply
          </button>
        </div>
      </div>

      {/* Portfolio Cards */}
      <div className="max-w-5xl mx-auto grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => (
          <div
            key={p.id}
            className="bg-white rounded-2xl shadow-md hover:shadow-lg transition p-5 flex flex-col"
          >
            <div className="flex gap-4">
              <img
                className="w-20 h-20 rounded-xl object-cover bg-gray-100 border"
                src={p.hero.profileImage || "/profile.png"}
                alt={p.hero.name}
              />
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900">
                  {p.hero.name}
                </h3>
                <p className="text-sm text-gray-600">{p.hero.title}</p>
                <p className="text-sm mt-2 text-gray-700 line-clamp-2">
                  {p.about.bio}
                </p>
              </div>
            </div>

            {/* Skills */}
            <div className="mt-3 flex flex-wrap gap-2">
              {p.skills?.slice(0, 6).map((s, i) => (
                <span
                  key={i}
                  className="px-3 py-1 text-xs rounded-full bg-purple-100 text-purple-700 font-medium"
                >
                  {s}
                </span>
              ))}
            </div>

            {/* Buttons */}
            <div className="mt-4 flex gap-3">
              <Link
                className="flex-1 text-center bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-4 py-2 rounded-lg shadow-md hover:opacity-90 transition"
                to={`/portfolio/${p.id}`}
              >
                View Portfolio
              </Link>
              <Link
                className="flex-1 text-center bg-gray-200 text-gray-700 px-4 py-2 rounded-lg shadow-md hover:bg-gray-300 transition"
                to={`/create?id=${p.id}`}
              >
                Edit
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
