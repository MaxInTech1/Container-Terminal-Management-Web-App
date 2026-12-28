import Link from "next/link";

export default function MoveToVisitPage() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-5 text-slate-900">
      {/* Breadcrumb & Title */}
      <div>
        <p className="text-xs text-slate-500">
          <Link href="/Home" className="hover:underline">
            Operations
          </Link>{" "}
          / <span className="font-medium text-slate-800">MOVE TO VISIT</span>
        </p>
        <h1 className="mt-1 text-xl font-semibold">Move To Visit</h1>
      </div>

      {/* Filters Card */}
      <div className="rounded-lg border border-slate-200 bg-white p-5">
        <div className="grid gap-4 md:grid-cols-[1fr_auto_150px_220px] md:items-end">
          {/* Conteneur */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="conteneur-move-visit"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Conteneur
            </label>
            <input
              id="conteneur-move-visit"
              type="text"
              placeholder="Enter container number"
              className="h-10 rounded border border-slate-300 bg-white px-3 font-mono text-sm uppercase text-slate-800 outline-none focus:border-[#0d122b]"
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
              htmlFor="engin-move-visit"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Engin
            </label>
            <select
              id="engin-move-visit"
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

          {/* Zone */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="zone-move-visit"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Zone
            </label>
            <select
              id="zone-move-visit"
              defaultValue=""
              className="h-10 rounded border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none focus:border-[#0d122b]"
            >
              <option value="">-- Select Zone --</option>
              <option value="Parc 01">Parc 01</option>
              <option value="Parc 02">Parc 02</option>
            </select>
          </div>
        </div>

        {/* Status Toggle & Counters */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4 text-xs">
          <div className="flex items-center gap-6 text-slate-700">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="move-visit-status"
                value="Non_Déplacés"
                defaultChecked
                className="accent-[#0d122b]"
              />
              <span>Non_Déplacés</span>
            </label>

            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="move-visit-status"
                value="Déplacés"
                className="accent-[#0d122b]"
              />
              <span>Déplacés</span>
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-4 font-mono text-slate-600">
            <span>
              Non_Déplacés: <strong className="text-slate-900">0</strong>
            </span>
            <span>
              Déplacés: <strong className="text-slate-900">0</strong>
            </span>
            <span>
              Laissez à la zone: <strong className="text-slate-900">0</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Date Range Card */}
      <div className="rounded-lg border border-slate-200 bg-white p-5">
        <div className="flex flex-wrap items-end gap-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="date-from"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Afficher les visites de la journée (Du)
            </label>
            <input
              id="date-from"
              type="date"
              defaultValue="13/12/2026"
              className="h-10 w-40 rounded border border-slate-300 bg-white px-3 font-mono text-sm text-slate-800 outline-none focus:border-[#0d122b]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="date-to"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Au
            </label>
            <input
              id="date-to"
              type="date"
              defaultValue="13/12/2026"
              className="h-10 w-40 rounded border border-slate-300 bg-white px-3 font-mono text-sm text-slate-800 outline-none focus:border-[#0d122b]"
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-white/10 bg-[#0d122b] text-[11px] uppercase tracking-wider text-slate-200">
              <tr className="divide-x divide-white/10">
                <th className="px-3 py-3 font-medium">Conteneur</th>
                <th className="px-3 py-3 font-medium">ISO/Type</th>
                <th className="px-3 py-3 font-medium">Position</th>
                <th className="px-3 py-3 font-medium">Visite</th>
                <th className="px-3 py-3 font-medium">Zone</th>
                <th className="px-3 py-3 font-medium">Client</th>
                <th className="px-3 py-3 font-medium">Date_Visit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-500">
              <tr className="divide-x divide-slate-200">
                <td colSpan={7} className="px-4 py-6 text-center text-xs">
                  No records displayed
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Réserves & Submit */}
      <div className="rounded-lg border border-slate-200 bg-white p-5">
        <div className="flex flex-col gap-3">
          <label
            htmlFor="reserves-move-visit"
            className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
          >
            Réserves
          </label>
          <textarea
            id="reserves-move-visit"
            rows={3}
            placeholder="Add any observations or remarks..."
            className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#0d122b]"
          />
          <div className="flex justify-end pt-1">
            <button
              type="button"
              className="h-10 rounded bg-emerald-600 px-6 text-sm font-medium text-white transition hover:bg-emerald-700"
            >
              Valider
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
