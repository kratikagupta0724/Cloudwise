
"use client";

import { useState } from "react";

export default function CostPage() {
  const [users, setUsers] = useState(100);
  const [storage, setStorage] = useState(50);
  const [hours, setHours] = useState(8);
  const [showResults, setShowResults] = useState(false);

  const calculateCost = () => {
  setShowResults(true);
};
  const iaas = Math.ceil(users / 100) * 4 * hours * 30 + storage * 2;
  const paas = Math.ceil(users / 150) * 6 * hours * 30 + storage * 2;
  const saas = users * 15 + storage * 2;

  return (
    <main className="min-h-screen bg-slate-950 text-white p-8">
      <div className="max-w-3xl mx-auto">

        <h1 className="text-3xl font-bold mb-6">
          CloudWise Cost Calculator
        </h1>

        <div className="bg-slate-800 p-6 rounded-xl space-y-5">

          <div>
            <label>Expected Users</label>
            <input
              type="number"
              value={users}
              onChange={(e) => setUsers(Number(e.target.value))}
              className="w-full p-3 mt-2 bg-white text-black rounded"
            />
          </div>

          <div>
            <label>Storage Required (GB)</label>
            <input
              type="number"
              value={storage}
              onChange={(e) => setStorage(Number(e.target.value))}
              className="w-full p-3 mt-2 bg-white text-black rounded"
            />
          </div>

          <div>
            <label>Daily Usage Hours</label>
            <input
              type="number"
              value={hours}
              onChange={(e) => setHours(Number(e.target.value))}
              className="w-full p-3 mt-2 bg-white text-black rounded"
            />
          </div>

          <button
            onClick={calculateCost}
            className="w-full bg-blue-600 p-3 rounded-lg font-bold"
          >
            Calculate Monthly Cost
          </button>
        </div>

        {showResults && (
          <div className="mt-8 bg-slate-800 p-6 rounded-xl">
            <h2 className="text-2xl font-bold mb-5">
              Monthly Cost Comparison
            </h2>

            <div className="space-y-4">
              <div className="bg-slate-700 p-4 rounded-lg">
                <h3 className="font-bold">IaaS</h3>
                <p className="text-green-400 text-xl">
                  ₹{iaas.toLocaleString("en-IN")}
                </p>
              </div>

              <div className="bg-slate-700 p-4 rounded-lg">
                <h3 className="font-bold">PaaS</h3>
                <p className="text-green-400 text-xl">
                  ₹{paas.toLocaleString("en-IN")}
                </p>
              </div>

              <div className="bg-slate-700 p-4 rounded-lg">
                <h3 className="font-bold">SaaS</h3>
                <p className="text-green-400 text-xl">
                  ₹{saas.toLocaleString("en-IN")}
                </p>
              </div>
            </div>

            <p className="mt-5 text-yellow-300 font-bold">
              Cheapest option: {
                iaas <= paas && iaas <= saas
                  ? "IaaS"
                  : paas <= saas ? "PaaS" : "SaaS"
              }
            </p>

            <p className="text-xs text-slate-400 mt-3">
              Estimated costs based on fictional ABES Cloud rates.
            </p>
          </div>
        )}

      </div>
    </main>
  );
}
