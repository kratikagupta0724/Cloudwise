
"use client";

import { useState } from "react";

export default function ScalingPage() {
  const [traffic, setTraffic] = useState(100);
  const [simulation, setSimulation] = useState(false);

  const hours = [
    { time: "12 AM", demand: 40 },
    { time: "3 AM", demand: 20 },
    { time: "6 AM", demand: 50 },
    { time: "9 AM", demand: 180 },
    { time: "12 PM", demand: 350 },
    { time: "3 PM", demand: 500 },
    { time: "6 PM", demand: 300 },
    { time: "9 PM", demand: 150 },
  ];

  const getInstances = (demand) => {
    return Math.max(1, Math.ceil(demand / 100));
  };
const scaledHours = hours.map((item) => ({
  ...item,
  demand: Math.round(item.demand * traffic / 100),
}));

const totalInstances = scaledHours.reduce(
  (total, item) => total + getInstances(item.demand),
  0
);

const totalCost = totalInstances * 4 * 3;
  return (
    <main className="min-h-screen bg-slate-950 text-white p-8">
      <div className="max-w-4xl mx-auto">

        <h1 className="text-3xl font-bold mb-3">
          CloudWise Auto-Scaling Simulator
        </h1>

        <p className="text-slate-300 mb-8">
          Simulate cloud resource scaling based on changing traffic.
        </p>

        <div className="bg-slate-800 p-6 rounded-xl mb-8">

          <label className="block mb-3">
            Traffic multiplier: {traffic}%
          </label>

          <input
            type="range"
            min="50"
            max="200"
            value={traffic}
            onChange={(e) => {
              setTraffic(Number(e.target.value));
              setSimulation(false);
            }}
            className="w-full"
          />

          <button
            onClick={() => setSimulation(true)}
            className="mt-5 w-full bg-blue-600 p-3 rounded-lg font-bold"
          >
            Run 24-Hour Simulation
          </button>

        </div>

        {simulation && (
          <div className="bg-slate-800 p-6 rounded-xl">

            <h2 className="text-2xl font-bold mb-5">
              24-Hour Traffic Report
            </h2>

            <div className="space-y-5">

              {scaledHours.map((item) => {
                  const demand = item.demand;

                const instances = getInstances(demand);

                return (
                  <div key={item.time}>
                    <div className="flex justify-between mb-2">
                      <span>{item.time}</span>
                      <span>{demand} users</span>
                    </div>

                    <div className="w-full bg-slate-700 rounded-full h-4">
                      <div
                        className="bg-blue-500 h-4 rounded-full"
                        style={{
                          width: `${Math.min(demand / 10, 100)}%`
                        }}
                      />
                    </div>

                    <p className="text-green-400 text-sm mt-2">
                      Active instances: {instances}
                    </p>
                  </div>
                );
              })}

            </div>

            <div className="mt-8 bg-slate-700 p-5 rounded-lg">
              <h3 className="font-bold text-xl mb-3">
                Simulation Summary
              </h3>

              <p>Total instances across 8 time intervals: {totalInstances}</p>
              <p>Estimated simulation cost: ₹{totalCost}</p>
              <p className="text-xs text-slate-300 mt-3">
                Fictional ABES Cloud rate: ₹4 per instance per hour.
                Each interval represents 3 hours.
              </p>
            </div>

          </div>
        )}

      </div>
    </main>
  );
}
