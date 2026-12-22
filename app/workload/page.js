
"use client";

import { useState } from "react";

export default function CostPage() {
  const [users, setUsers] = useState("100");
  const [storage, setStorage] = useState("50");
  const [hours, setHours] = useState("8");
  const [results, setResults] = useState(null);

  function calculate() {
    const u = Math.max(1, Number(users) || 1);
    const s = Math.max(0, Number(storage) || 0);
    const h = Math.min(24, Math.max(0, Number(hours) || 0));

    // Fictional ABES Cloud rate card
    const storageCost = s * 2;

    const iaasInstances = Math.ceil(u / 100);
    const paasInstances = Math.ceil(u / 150);

    const iaas = iaasInstances * 4 * h * 30 + storageCost;
    const paas = paasInstances * 6 * h * 30 + storageCost;
    const saas = u * 15 + storageCost;

    setResults([
      {
        name: "IaaS",
        cost: iaas,
        detail: `${iaasInstances} instance(s) × ₹4/hour`
      },
      {
        name: "PaaS",
        cost: paas,
        detail: `${paasInstances} instance(s) × ₹6/hour`
      },
      {
        name: "SaaS",
        cost: saas,
        detail: "₹15 per user/month"
      }
    ]);
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-3xl mx-auto">

        <h1 className="text-3xl font-bold mb-3">
          CloudWise Cost Calculator
        </h1>

        <p className="text-slate-300 mb-8">
          Compare estimated monthly cloud costs.
        </p>

        <div className="bg-slate-800 p-6 rounded-xl space-y-5">

          <div>
            <label className="block mb-2">Expected Users</label>
            <input
              type="number"
              min="1"
              value={users}
              onChange={(e) => setUsers(e.target.value)}
              className="w-full p-3 bg-white text-black rounded-lg"
            />
          </div>

          <div>
            <label className="block mb-2">
              Storage Required (GB)
            </label>
            <input
              type="number"
              min="0"
              value={storage}
              onChange={(e) => setStorage(e.target.value)}
              className="w-full p-3 bg-white text-black rounded-lg"
            />
          </div>

          <div>
            <label className="block mb-2">
              Daily Usage Hours
            </label>
            <input
              type="number"
              min="0"
              max="24"
              value={hours}
              onChange={(e) => setHours(e.target.value)}
              className="w-full p-3 bg-white text-black rounded-lg"
            />
          </div>

          <button
            onClick={calculate}
            className="w-full bg-blue-600 hover:bg-blue-700 p-3 rounded-lg font-bold"
          >
            Calculate Monthly Cost
          </button>

        </div>

        {results && (
          <div className="mt-8 bg-slate-800 p-6 rounded-xl">

            <h2 className="text-2xl font-bold mb-5">
              Monthly Cost Comparison
            </h2>

            <div className="space-y-4">
              {results.map((item) => (
                <div
                  key={item.name}
                  className="bg-slate-700 p-4 rounded-lg"
                >
                  <div className="flex justify-between gap-3">
                    <h3 className="font-bold">{item.name}</h3>

                    <p className="font-bold text-green-400">
                      ₹{item.cost.toLocaleString("en-IN")}
                    </p>
                  </div>

                  <p className="text-sm text-slate-300 mt-1">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-5 text-yellow-300 font-semibold">
              Cheapest option:{" "}
              {results.reduce((a, b) =>
                a.cost < b.cost ? a : b
              ).name}
            </p>

            <p className="text-xs text-slate-400 mt-3">
              Simulated estimates based on fictional ABES Cloud rates.
            </p>

          </div>
        )}

      </div>
    </main>
  );
}
