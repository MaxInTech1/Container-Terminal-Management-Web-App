import Link from "next/link";

export default function ContainersSsrPage() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-5 text-slate-900">
      {/* Breadcrumb & Title */}
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-xs text-slate-500">
            <Link href="/Home" className="hover:underline">
              Operations
            </Link>{" "}
            / <span className="font-medium text-slate-800">CONTAINERS SSR</span>
          </p>
          <h1 className="mt-1 text-xl font-semibold">Containers SSR</h1>
        </div>

        <span className="text-xs text-slate-500">
          Date de Validité:{" "}
          <strong className="font-mono font-medium text-slate-800">
            13/12/2026 00:00:00
          </strong>
        </span>
      </div>

      {/* Filters Card */}
      <div className="rounded-lg border border-slate-200 bg-white p-5">
        <div className="grid gap-4 md:grid-cols-[1fr_auto_180px] md:items-end">
          {/* BAT Number */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="bat-number-ssr"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              BAT Number
            </label>
            <input
              id="bat-number-ssr"
              type="text"
              placeholder="Enter BAT number"
              className="h-10 rounded border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none focus:border-[#0d122b]"
            />
          </div>

          {/* Search Button */}
          <button
            type="button"
            className="h-10 rounded bg-[#0d122b] px-5 text-sm font-medium text-white transition hover:bg-[#18214d]"
          >
            Search
          </button>

          {/* Engin */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="engin-ssr"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Engin
            </label>
            <select
              id="engin-ssr"
              defaultValue=""
              className="h-10 rounded border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none focus:border-[#0d122b]"
            >
              <option value="" disabled>
                Select
              </option>
              <option value="RTG-01">RTG-01</option>
              <option value="RTG-02">RTG-02</option>
              <option value="RS-01">RS-01</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-white/10 bg-[#0d122b] text-[11px] uppercase tracking-wider text-slate-200">
              <tr className="divide-x divide-white/10">
                <th className="px-4 py-3 font-medium">BAT N</th>
                <th className="px-4 py-3 font-medium">Conteneur</th>
                <th className="px-4 py-3 font-medium">ISO/Type</th>
                <th className="px-4 py-3 font-medium">Mission</th>
                <th className="px-4 py-3 font-medium">Owner</th>
                <th className="px-4 py-3 font-medium">Poids</th>
                <th className="px-4 py-3 font-medium">BL</th>
                <th className="px-4 py-3 font-medium">Date_IN</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              <tr className="divide-x divide-slate-200 hover:bg-slate-50">
                <td className="px-4 py-3 font-mono font-medium text-slate-900">176</td>
                <td className="px-4 py-3 font-mono font-medium text-slate-900">CMAU8563849</td>
                <td className="px-4 py-3 font-mono">45G1/40</td>
                <td className="px-4 py-3">Lift-Off (Cancel LV)</td>
                <td className="px-4 py-3">CMA</td>
                <td className="px-4 py-3 font-mono">29893</td>
                <td className="px-4 py-3 font-mono">IBC1545100</td>
                <td className="px-4 py-3 font-mono">11:12</td>
              </tr>

              <tr className="divide-x divide-slate-200 hover:bg-slate-50">
                <td className="px-4 py-3 font-mono font-medium text-slate-900">072</td>
                <td className="px-4 py-3 font-mono font-medium text-slate-900">TCLU3758667</td>
                <td className="px-4 py-3 font-mono">22G0/20</td>
                <td className="px-4 py-3">Lift-Off (Cancel LV)</td>
                <td className="px-4 py-3">CMA</td>
                <td className="px-4 py-3 font-mono">30076</td>
                <td className="px-4 py-3 font-mono">DLN0318029</td>
                <td className="px-4 py-3 font-mono">11:15</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Seal Number, Réserves & Submit */}
      <div className="rounded-lg border border-slate-200 bg-white p-5">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="seal-number-ssr"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Seal number (DP World)
            </label>
            <input
              id="seal-number-ssr"
              type="text"
              placeholder="Enter DP World seal number"
              className="h-10 rounded border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none focus:border-[#0d122b]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="reserves-ssr"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Réserves
            </label>
            <textarea
              id="reserves-ssr"
              rows={3}
              placeholder="Add any observations or remarks..."
              className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#0d122b]"
            />
          </div>

          <div className="flex justify-end pt-1">
            <button
              type="button"
              className="h-10 rounded bg-emerald-600 px-6 text-sm font-medium text-white transition hover:bg-[#18214d]"
            >
              Valider
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
