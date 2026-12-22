
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white p-8">

      <div className="max-w-5xl mx-auto text-center">

        <h1 className="text-5xl font-bold text-blue-400 mb-4">
          CloudWise
        </h1>

        <h2 className="text-2xl font-semibold mb-4">
          Smart Cloud Service and Cost Advisor
        </h2>

        <p className="text-slate-300 mb-10">
          Make smarter cloud decisions with workload recommendations,
          cost comparisons and auto-scaling simulation.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="bg-slate-800 p-6 rounded-xl">
            <h3 className="text-xl font-bold mb-3">
              Workload Advisor
            </h3>
            <p className="text-slate-300 mb-5">
              Find the suitable cloud service and deployment model.
            </p>
            <a
              href="/workload"
              className="block bg-blue-600 p-3 rounded-lg font-bold"
            >
              Explore Workload
            </a>
          </div>

          <div className="bg-slate-800 p-6 rounded-xl">
            <h3 className="text-xl font-bold mb-3">
              Cost Calculator
            </h3>
            <p className="text-slate-300 mb-5">
              Compare monthly costs of IaaS, PaaS and SaaS.
            </p>
            <a
              href="/cost"
              className="block bg-blue-600 p-3 rounded-lg font-bold"
            >
              Calculate Cost
            </a>
          </div>

          <div className="bg-slate-800 p-6 rounded-xl">
            <h3 className="text-xl font-bold mb-3">
              Auto-Scaling Simulator
            </h3>
            <p className="text-slate-300 mb-5">
              Simulate traffic changes and cloud instance scaling.
            </p>
            <a
              href="/scaling"
              className="block bg-blue-600 p-3 rounded-lg font-bold"
            >
              Run Simulation
            </a>
          </div>

        </div>

        <p className="text-slate-400 mt-12 text-sm">
          CloudWise | ABES Cloud Computing Hackathon Project
        </p>

      </div>
    </main>
  );
}
