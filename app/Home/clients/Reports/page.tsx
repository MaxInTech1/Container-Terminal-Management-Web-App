import Link from "next/link";

export default function ReportsPage() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-5 text-slate-900">
      {/* Breadcrumb & Title */}
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-xs text-slate-500">
            <Link href="/Home" className="hover:underline">
              Client area
            </Link>{" "}
            / <span className="font-medium text-slate-800">REPORTS</span>
          </p>
          <h1 className="mt-1 text-xl font-semibold">Reports</h1>
        </div>

        <button
          type="button"
          className="inline-flex h-9 items-center gap-2 rounded border border-emerald-700/30 bg-emerald-50 px-3.5 text-xs font-medium text-emerald-900 transition hover:bg-emerald-100"
        >
          Export Excel
        </button>
      </div>

      {/* Filters Card */}
      <div className="rounded-lg border border-slate-200 bg-white p-5">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-[160px_160px_1fr_1fr_auto] lg:items-end">
          {/* Between */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="report-between"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Between
            </label>
            <input
              id="report-between"
              type="date"
              className="h-10 rounded border border-slate-300 bg-white px-3 font-mono text-sm text-slate-800 outline-none focus:border-[#0d122b]"
            />
          </div>

          {/* And */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="report-and"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              And
            </label>
            <input
              id="report-and"
              type="date"
              className="h-10 rounded border border-slate-300 bg-white px-3 font-mono text-sm text-slate-800 outline-none focus:border-[#0d122b]"
            />
          </div>

          {/* Movement Type */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="report-movement"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Mouvement
            </label>
            <select
              id="report-movement"
              defaultValue="Livraison"
              className="h-10 rounded border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none focus:border-[#0d122b]"
            >
              <option value="Débarqué sous Palan">Débarqué sous Palan</option>
              <option value="Débarqué à Quai">Débarqué à Quai</option>
              <option value="Entrée au Parc">Entrée au Parc</option>
              <option value="Visite Douane (Yard To CI)">
                Visite Douane (Yard To CI)
              </option>
              <option value="Visite Phyto (Yard To CI)">
                Visite Phyto (Yard To CI)
              </option>
              <option value="Déplacement">Déplacement</option>
              <option value="Retour au Parc (CI To Yard)">
                Retour au Parc (CI To Yard)
              </option>
              <option value="Livraison">Livraison</option>
              <option value="Restitution">Restitution</option>
              <option value="Mise à Quai">Mise à Quai</option>
              <option value="Embarquement">Embarquement</option>
              <option value="Pesage (Yard To CI)">Pesage (Yard To CI)</option>
              <option value="Mise à Disposition Vide">
                Mise à Disposition Vide
              </option>
              <option value="Visite DCP (Yard To CI)">
                Visite DCP (Yard To CI)
              </option>
              <option value="Lift-On Track">Lift-On Track</option>
              <option value="Lift-Off Track">Lift-Off Track</option>
              <option value="Expertise (Yard To CI)">
                Expertise (Yard To CI)
              </option>
              <option value="Déplacement vide">Déplacement vide</option>
              <option value="Restitution Plein">Restitution Plein</option>
              <option value="VETERINAIRE (Yard To CI)">
                VETERINAIRE (Yard To CI)
              </option>
            </select>
          </div>

          {/* Recherche Client */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="report-client"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Recherche Client
            </label>
            <input
              id="report-client"
              type="text"
              placeholder="Search client..."
              className="h-10 rounded border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none focus:border-[#0d122b]"
            />
          </div>

          {/* Search Button */}
          <button
            type="button"
            className="h-10 rounded bg-[#0d122b] px-5 text-sm font-medium text-white transition hover:bg-[#18214d]"
          >
            Recherche
          </button>
        </div>
      </div>

      {/* Reports Table */}
      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-white/10 bg-[#0d122b] text-[11px] uppercase tracking-wider text-slate-200">
              <tr className="divide-x divide-white/10">
                <th className="px-4 py-3 font-medium">N°</th>
                <th className="px-4 py-3 font-medium">Date Mouvement</th>
                <th className="px-4 py-3 font-medium">Conteneur</th>
                <th className="px-4 py-3 font-medium">ISO Type</th>
                <th className="px-4 py-3 font-medium">Mouvement</th>
                <th className="px-4 py-3 font-medium">Etat</th>
                <th className="px-4 py-3 font-medium">Client</th>
                <th className="px-4 py-3 font-medium">Armateur</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-500">
              <tr className="divide-x divide-slate-200">
                <td colSpan={8} className="px-4 py-8 text-center text-xs">
                  No report rows displayed
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
