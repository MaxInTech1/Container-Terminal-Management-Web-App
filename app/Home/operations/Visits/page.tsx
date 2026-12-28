import Link from "next/link";

export default function VisitsPage() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-5 text-slate-900">
      {/* Breadcrumb & Title */}
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-xs text-slate-500">
            <Link href="/Home" className="hover:underline">
              Operations
            </Link>{" "}
            / <span className="font-medium text-slate-800">VISITS</span>
          </p>
          <h1 className="mt-1 text-xl font-semibold">Visits</h1>
        </div>

        <label className="flex items-center gap-2 text-xs text-slate-600">
          <input
            type="checkbox"
            className="h-3.5 w-3.5 rounded border-slate-300 accent-[#0d122b]"
          />
          <span>Visites pour la date du :</span>
        </label>
      </div>

      {/* Filters Card */}
      <div className="rounded-lg border border-slate-200 bg-white p-5">
        <div className="grid gap-4 md:grid-cols-[1fr_220px_auto] md:items-end">
          {/* Conteneur */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="conteneur-visit"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Conteneur
            </label>
            <input
              id="conteneur-visit"
              type="text"
              placeholder="Enter container number"
              className="h-10 rounded border border-slate-300 bg-white px-3 font-mono text-sm uppercase text-slate-800 outline-none focus:border-[#0d122b]"
            />
          </div>

          {/* Zone */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="zone-visit"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Zone
            </label>
            <select
              id="zone-visit"
              defaultValue="All"
              className="h-10 rounded border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none focus:border-[#0d122b]"
            >
              <option value="All">All</option>
              <option value="Zone de visite 02 (Parc 02)">
                Zone de visite 02 (Parc 02)
              </option>
            </select>
          </div>

          {/* Search Button */}
          <button
            type="button"
            className="h-10 rounded bg-[#0d122b] px-5 text-sm font-medium text-white transition hover:bg-[#18214d]"
          >
            Search
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-white/10 bg-[#0d122b] text-[11px] uppercase tracking-wider text-slate-200">
              <tr className="divide-x divide-white/10">
                <th className="px-3 py-3 font-medium">N°</th>
                <th className="px-3 py-3 font-medium">Conteneur</th>
                <th className="px-3 py-3 font-medium">OOG</th>
                <th className="px-3 py-3 font-medium">FRIGO</th>
                <th className="px-3 py-3 font-medium">BL</th>
                <th className="px-3 py-3 font-medium">Client</th>
                <th className="px-3 py-3 font-medium">Visite</th>
                <th className="px-3 py-3 font-medium">Zone</th>
                <th className="px-3 py-3 font-medium">ordre</th>
                <th className="px-3 py-3 font-medium">Designation</th>
                <th className="px-3 py-3 font-medium">Date_Visit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              <tr className="divide-x divide-slate-200 hover:bg-slate-50">
                <td className="px-3 py-2.5 font-mono">1</td>
                <td className="px-3 py-2.5 font-mono font-medium text-slate-900">
                  TCKU6224225
                </td>
                <td className="px-3 py-2.5">False</td>
                <td className="px-3 py-2.5">N</td>
                <td className="px-3 py-2.5 font-mono">CHN4129074</td>
                <td className="px-3 py-2.5">EXTRA METAL SARL</td>
                <td className="px-3 py-2.5">Visite Douane (Yard To CI)</td>
                <td className="px-3 py-2.5">Zone de visite 02 (Parc 02)</td>
                <td className="px-3 py-2.5 font-mono">4</td>
                <td className="px-3 py-2.5">
                  6X40&apos; STC TUBE MANUFACTURING LIGNE WITH ACCESSORIES
                </td>
                <td className="px-3 py-2.5 font-mono">13/12/2026 00:00:00</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Visit Details Form Card */}
      <div className="mx-auto w-full max-w-3xl overflow-hidden rounded-lg border border-slate-200 bg-white">
        {/* Section 1: Visit Information */}
        <div className="border-b border-white/10 bg-[#0d122b] px-5 py-2.5 text-center text-[11px] font-medium uppercase tracking-wider text-slate-200">
          Visit Information
        </div>

        <div className="grid gap-4 p-5 md:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="info-container"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Container
            </label>
            <input
              id="info-container"
              type="text"
              readOnly
              className="h-10 rounded border border-slate-200 bg-slate-50 px-3 font-mono text-sm text-slate-700 outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="info-visite"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Visit
            </label>
            <input
              id="info-visite"
              type="text"
              readOnly
              className="h-10 rounded border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700 outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5 md:col-span-2">
            <label
              htmlFor="visit-date"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Date
            </label>
            <input
              id="visit-date"
              type="date"
              placeholder="Start Date of visit"
              className="h-10 rounded border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none focus:border-[#0d122b]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="visit-seal"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Seal
            </label>
            <input
              id="visit-seal"
              type="text"
              placeholder="Enter a number"
              className="h-10 rounded border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none focus:border-[#0d122b]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="visit-Inspector"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Inspector
            </label>
            <input
              id="visit-Inspector"
              type="text"
              placeholder="Enter inspector name"
              className="h-10 rounded border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none focus:border-[#0d122b]"
            />
          </div>

          <div className="flex flex-col gap-1.5 md:col-span-2">
            <label
              htmlFor="visit-reserve"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Reserve
            </label>
            <textarea
              id="visit-reserve"
              rows={3}
              placeholder="Write your comment here..."
              className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#0d122b]"
            />
          </div>
        </div>

        {/* Section 2: Team information */}
        <div className="border-y border-white/10 bg-[#0d122b] px-5 py-2.5 text-center text-[11px] font-medium uppercase tracking-wider text-slate-200">
          Team Information
        </div>

        <div className="flex flex-col gap-4 p-5">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="nbr-equipe"
                className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
              >
                Nbr_Equipe
              </label>
              <input
                id="nbr-equipe"
                type="number"
                defaultValue={0}
                className="h-10 rounded border border-slate-300 bg-white px-3 font-mono text-sm text-slate-800 outline-none focus:border-[#0d122b]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="nbr-personne"
                className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
              >
                Nbr_Personne
              </label>
              <input
                id="nbr-personne"
                type="number"
                placeholder="Enter a number"
                className="h-10 rounded border border-slate-300 bg-white px-3 font-mono text-sm text-slate-800 outline-none focus:border-[#0d122b]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="nbr-heure-equipe"
                className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
              >
                NBR_Heure_Equipe
              </label>
              <input
                id="nbr-heure-equipe"
                type="number"
                placeholder="0"
                className="h-10 rounded border border-slate-300 bg-white px-3 font-mono text-sm text-slate-800 outline-none focus:border-[#0d122b]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="nbr-heure-engin"
                className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
              >
                NBR_Heure_Engin
              </label>
              <input
                id="nbr-heure-engin"
                type="number"
                placeholder="0"
                className="h-10 rounded border border-slate-300 bg-white px-3 font-mono text-sm text-slate-800 outline-none focus:border-[#0d122b]"
              />
            </div>
          </div>

          {/* Checkboxes */}
          <div className="flex flex-col gap-2 border-t border-slate-100 pt-3 text-xs text-slate-700">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                className="h-3.5 w-3.5 rounded border-slate-300 accent-[#0d122b]"
              />
              <span>
                Appliquer la visite à tous les conteneurs du BL:{" "}
                <strong className="font-mono text-slate-900">CHN4129074</strong>
              </span>
            </label>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                className="h-3.5 w-3.5 rounded border-slate-300 accent-[#0d122b]"
              />
              <span>Attribution conteneur vide</span>
            </label>
          </div>

          {/* Submit */}
          <div className="flex justify-end pt-2">
            <button
              type="button"
              className="h-10 rounded bg-emerald-600 px-6 text-sm font-medium text-white transition hover:bg-[#18214d]"
            >
              Submit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
