import Link from "next/link";

export default function LiftOnPage() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-5 text-slate-900">
      {/* Breadcrumb & Title */}
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-xs text-slate-500">
            <Link href="/Home" className="hover:underline">
              Operations
            </Link>{" "}
            / <span className="font-medium text-slate-800">LIFT ON</span>
          </p>
          <h1 className="mt-1 text-xl font-semibold">Lift On</h1>
        </div>

        <div className="flex items-center gap-3 text-xs text-slate-500">
          <span>
            Date de Validité:{" "}
            <strong className="font-mono font-medium text-slate-800">
              14/12/2026 00:00:00
            </strong>
          </span>
          <span className="rounded border border-slate-200 bg-white px-2.5 py-0.5 font-medium text-slate-700">
            Total rows: 3
          </span>
        </div>
      </div>

      {/* Filters Card */}
      <div className="rounded-lg border border-slate-200 bg-white p-5">
        <div className="grid gap-4 md:grid-cols-[1fr_auto_140px_140px_160px] md:items-end">
          {/* BAT Number */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="bat-number"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              BAT Number
            </label>
            <input
              id="bat-number"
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
              htmlFor="engin"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Engin
            </label>
            <select
              id="engin"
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

          {/* Bloc */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="bloc"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Bloc
            </label>
            <select
              id="bloc"
              defaultValue=""
              className="h-10 rounded border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none focus:border-[#0d122b]"
            >
              <option value="" disabled>
                Select
              </option>
              <option value="03A">03A</option>
              <option value="05A">05A</option>
              <option value="06A">06A</option>
            </select>
          </div>

          {/* Zone */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="zone"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Zone
            </label>
            <select
              id="zone"
              defaultValue="All"
              className="h-10 rounded border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none focus:border-[#0d122b]"
            >
              <option value="All">All</option>
              <option value="Zone A">Zone A</option>
              <option value="Zone B">Zone B</option>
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
                <th className="px-3 py-3 font-medium">BAT N</th>
                <th className="px-3 py-3 font-medium">Position</th>
                <th className="px-3 py-3 font-medium">Conteneur</th>
                <th className="px-3 py-3 font-medium">ISO/Type</th>
                <th className="px-3 py-3 font-medium">Mission</th>
                <th className="px-3 py-3 font-medium">Owner</th>
                <th className="px-3 py-3 font-medium">Poids</th>
                <th className="px-3 py-3 font-medium">BL</th>
                <th className="px-3 py-3 font-medium">Client</th>
                <th className="px-3 py-3 font-medium">Date_IN</th>
                <th className="px-3 py-3 font-medium">RX</th>
                <th className="px-3 py-3 font-medium">WE</th>
                <th className="px-3 py-3 font-medium">DSTR</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              <tr className="divide-x divide-slate-200 hover:bg-slate-50">
                <td className="px-3 py-2.5 font-mono font-medium text-slate-900">083</td>
                <td className="px-3 py-2.5 font-mono">06A10D3</td>
                <td className="px-3 py-2.5 font-mono font-medium text-slate-900">GESU6100043</td>
                <td className="px-3 py-2.5 font-mono">45G1/40</td>
                <td className="px-3 py-2.5">Lift-On (LV)</td>
                <td className="px-3 py-2.5">CMA</td>
                <td className="px-3 py-2.5 font-mono">13770</td>
                <td className="px-3 py-2.5 font-mono">GEN2069609</td>
                <td className="px-3 py-2.5">FADERCO SPA</td>
                <td className="px-3 py-2.5 font-mono">13/12/2026 11:21:54</td>
                <td className="px-3 py-2.5">Non</td>
                <td className="px-3 py-2.5">Non</td>
                <td className="px-3 py-2.5"></td>
              </tr>

              <tr className="divide-x divide-slate-200 hover:bg-slate-50">
                <td className="px-3 py-2.5 font-mono font-medium text-slate-900">015</td>
                <td className="px-3 py-2.5 font-mono">05A07D3</td>
                <td className="px-3 py-2.5 font-mono font-medium text-slate-900">FCIU3197603</td>
                <td className="px-3 py-2.5 font-mono">22G0/20</td>
                <td className="px-3 py-2.5">Lift-On (LV)</td>
                <td className="px-3 py-2.5">CMA</td>
                <td className="px-3 py-2.5 font-mono">29578</td>
                <td className="px-3 py-2.5 font-mono">DLN0318029</td>
                <td className="px-3 py-2.5">SPA ALGERIAN QATARI STEEL</td>
                <td className="px-3 py-2.5 font-mono">13/12/2026 11:25:17</td>
                <td className="px-3 py-2.5">Non</td>
                <td className="px-3 py-2.5">Non</td>
                <td className="px-3 py-2.5"></td>
              </tr>

              <tr className="divide-x divide-slate-200 hover:bg-slate-50">
                <td className="px-3 py-2.5 font-mono font-medium text-slate-900">013</td>
                <td className="px-3 py-2.5 font-mono">03A45D1</td>
                <td className="px-3 py-2.5 font-mono font-medium text-slate-900">SEKU5993547</td>
                <td className="px-3 py-2.5 font-mono">45G1/40</td>
                <td className="px-3 py-2.5">Lift-On (LV)</td>
                <td className="px-3 py-2.5">CMA</td>
                <td className="px-3 py-2.5 font-mono">29606</td>
                <td className="px-3 py-2.5 font-mono">IBC1556917</td>
                <td className="px-3 py-2.5">SPA GENERAL EMBALLAGE</td>
                <td className="px-3 py-2.5 font-mono">13/12/2026 11:26:24</td>
                <td className="px-3 py-2.5">Non</td>
                <td className="px-3 py-2.5">Non</td>
                <td className="px-3 py-2.5"></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Réserves & Submit */}
      <div className="rounded-lg border border-slate-200 bg-white p-5">
        <div className="flex flex-col gap-3">
          <label
            htmlFor="reserves"
            className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
          >
            Reserves
          </label>
          <textarea
            id="reserves"
            rows={3}
            placeholder="Add any observations or remarks..."
            className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#0d122b]"
          />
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
