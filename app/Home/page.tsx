import Link from "next/link";

export default function HomePage() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-5 text-slate-900">
      {/* Header */}
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="flex items-center gap-3">
          <h1 className="text-xl font-semibold">Today&apos;s Operations Overview</h1>
          <span className="rounded border border-slate-200 bg-white px-2.5 py-0.5 text-xs text-slate-600"> Port of DP Word Djen Djen</span>
        </div>
        <p className="text-xs text-slate-500">Live shift snapshot · Thu 24 Dec</p>
      </div>

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-wider text-slate-500">
            <span>Yard Occupancy</span>
            <span className="rounded bg-amber-50 px-1.5 py-0.5 text-amber-700">HIGH</span>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-semibold">74.2%</span>
            <span className="text-xs text-slate-500">/ 16,820 TEU</span>
          </div>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div className="h-full w-[74%] rounded-full bg-[#0d122b]" />
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <span className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
            Containers in Yard
          </span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-semibold">12,480</span>
            <span className="text-xs text-slate-500">TEU</span>
          </div>
          <p className="mt-3 text-xs text-slate-500">8,910 Full · 3,570 Empty</p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <span className="text-[11px] font-medium uppercase tracking-wider text-slate-500">Gate In Trucks</span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-semibold">184</span>
            <span className="text-xs font-medium text-emerald-700">+12 vs avg</span>
          </div>
          <p className="mt-3 text-xs text-slate-500">159 Gate Out completed</p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <span className="text-[11px] font-medium uppercase tracking-wider text-slate-500">Pending Moves</span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-semibold">37</span>
            <span className="text-xs text-slate-500">open orders</span>
          </div>
          <p className="mt-3 text-xs text-slate-500">24 Moves · 13 House Keeping</p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-4 sm:col-span-2">
          <span className="text-[11px] font-medium uppercase tracking-wider text-slate-500">Gate Queue / Visits</span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-semibold">14</span>
            <span className="text-xs text-slate-500">trucks on-site</span>
          </div>
          <p className="mt-3 text-xs text-slate-500">Avg turnaround: 28 min</p>
        </div>
      </div>

      {/* Pending Moves & Gate Queue */}
      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-700">Pending Moves &amp; Gate Queue</h2>
            <p className="mt-0.5 text-xs text-slate-500">Open work orders awaiting operator confirmation</p>
          </div>
          <Link href="/Home/operations/Moves" className="text-xs font-medium text-slate-900 hover:underline">View all queue →</Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-3 font-medium">Operation</th>
                <th className="px-5 py-3 font-medium">Container #</th>
                <th className="px-5 py-3 font-medium">Block / Slot</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 text-right font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr className="hover:bg-slate-50">
                <td className="px-5 py-3.5 font-medium text-slate-900">MOVES</td>
                <td className="px-5 py-3.5 font-mono text-slate-700">MSKU4829104</td>
                <td className="px-5 py-3.5 font-mono text-slate-600">B-12-03 → C-04-01</td>
                <td className="px-5 py-3.5">
                  <span className="rounded bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-700">Pending</span>
                </td>
                <td className="px-5 py-3.5 text-right font-medium">
                  <Link href="/Home/operations/Moves" className="text-slate-900 hover:underline">Open</Link>
                </td>
              </tr>

              <tr className="hover:bg-slate-50">
                <td className="px-5 py-3.5 font-medium text-slate-900">GATE IN</td>
                <td className="px-5 py-3.5 font-mono text-slate-700">CMAU7712045</td>
                <td className="px-5 py-3.5 font-mono text-slate-600">Lane G-02</td>
                <td className="px-5 py-3.5">
                  <span className="rounded bg-sky-50 px-2 py-0.5 text-[11px] font-medium text-sky-700">At Gate</span>
                </td>
                <td className="px-5 py-3.5 text-right font-medium">
                  <Link href="/Home/clients/gate-in" className="text-slate-900 hover:underline">Process</Link>
                </td>
              </tr>

              <tr className="hover:bg-slate-50">
                <td className="px-5 py-3.5 font-medium text-slate-900">HOUSE KEEPING</td>
                <td className="px-5 py-3.5 font-mono text-slate-700">TCNU9031128</td>
                <td className="px-5 py-3.5 font-mono text-slate-600">D-07-02 → D-07-04</td>
                <td className="px-5 py-3.5">
                  <span className="rounded bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-700">Pending</span>
                </td>
                <td className="px-5 py-3.5 text-right font-medium">
                  <Link href="/Home/operations/HouseKeeping" className="text-slate-900 hover:underline">Open</Link>
                </td>
              </tr>

              <tr className="hover:bg-slate-50">
                <td className="px-5 py-3.5 font-medium text-slate-900">LIFT ON</td>
                <td className="px-5 py-3.5 font-mono text-slate-700">MSCU5510922</td>
                <td className="px-5 py-3.5 font-mono text-slate-600">Y-04-01</td>
                <td className="px-5 py-3.5">
                  <span className="rounded bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">Ready</span>
                </td>
                <td className="px-5 py-3.5 text-right font-medium">
                  <Link href="/Home/logistics/LiftOn" className="text-slate-900 hover:underline">Assign</Link>
                </td>
              </tr>

              <tr className="hover:bg-slate-50">
                <td className="px-5 py-3.5 font-medium text-slate-900">MOVE TO VISIT</td>
                <td className="px-5 py-3.5 font-mono text-slate-700">HLXU3190441</td>
                <td className="px-5 py-3.5 font-mono text-slate-600">A-09-02 → V-01</td>
                <td className="px-5 py-3.5">
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">Scheduled</span>
                </td>
                <td className="px-5 py-3.5 text-right font-medium">
                  <Link href="/Home/operations/MoveToVisit" className="text-slate-900 hover:underline">Open</Link>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
