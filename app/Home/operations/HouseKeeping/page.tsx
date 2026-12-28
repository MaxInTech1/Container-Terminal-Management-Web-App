import Link from "next/link";

export default function HouseKeepingPage() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-5 text-slate-900">
      {/* Breadcrumb & Title */}
      <div>
        <p className="text-xs text-slate-500">
          <Link href="/Home" className="hover:underline">
            Operations
          </Link>{" "}
          / <span className="font-medium text-slate-800">HOUSE KEEPING</span>
        </p>
        <h1 className="mt-1 text-xl font-semibold">House Keeping</h1>
      </div>

      {/* Search Card */}
      <div className="rounded-lg border border-slate-200 bg-white p-5">
        <div className="grid gap-4 md:grid-cols-[1fr_auto_180px] md:items-end">
          {/* Conteneur */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="conteneur-hk"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Conteneur
            </label>
            <input
              id="conteneur-hk"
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
              htmlFor="engin-hk"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Engin
            </label>
            <select
              id="engin-hk"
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

        {/* Container Metadata Strip */}
        <div className="mt-4 grid grid-cols-2 divide-x divide-slate-200 rounded border border-slate-200 bg-slate-50 text-xs sm:grid-cols-4 lg:grid-cols-6">
          <div className="px-3 py-2">
            <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-500">
              Type
            </span>
            <span className="font-mono text-slate-800">—</span>
          </div>
          <div className="px-3 py-2">
            <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-500">
              Plombage
            </span>
            <span className="font-mono text-slate-800">—</span>
          </div>
          <div className="px-3 py-2">
            <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-500">
              Etat
            </span>
            <span className="font-mono text-slate-800">—</span>
          </div>
          <div className="px-3 py-2">
            <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-500">
              Poids / OOG / DGX / FRIGO
            </span>
            <span className="font-mono text-slate-800">—</span>
          </div>
          <div className="px-3 py-2">
            <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-500">
              Escale / Navire / Du
            </span>
            <span className="font-mono text-slate-800">—</span>
          </div>
          <div className="px-3 py-2">
            <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-500">
              BL / Notify
            </span>
            <span className="font-mono text-slate-800">—</span>
          </div>
        </div>
      </div>

      {/* Current Position */}
      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        <div className="border-b border-white/10 bg-[#0d122b] px-5 py-2.5 text-center text-[11px] font-medium uppercase tracking-wider text-slate-200">
          Current Position
        </div>

        <div className="grid gap-4 p-5 sm:grid-cols-2 md:grid-cols-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="current-block"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Block
            </label>
            <input
              id="current-block"
              type="text"
              readOnly
              placeholder="—"
              className="h-10 rounded border border-slate-200 bg-slate-50 px-3 font-mono text-sm text-slate-700 outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="current-bay"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Bay
            </label>
            <input
              id="current-bay"
              type="text"
              readOnly
              placeholder="—"
              className="h-10 rounded border border-slate-200 bg-slate-50 px-3 font-mono text-sm text-slate-700 outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="current-row"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Row
            </label>
            <input
              id="current-row"
              type="text"
              readOnly
              placeholder="—"
              className="h-10 rounded border border-slate-200 bg-slate-50 px-3 font-mono text-sm text-slate-700 outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="current-tier"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Tier
            </label>
            <input
              id="current-tier"
              type="text"
              readOnly
              placeholder="—"
              className="h-10 rounded border border-slate-200 bg-slate-50 px-3 font-mono text-sm text-slate-700 outline-none"
            />
          </div>
        </div>
      </div>

      {/* New Position */}
      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        <div className="border-b border-white/10 bg-[#0d122b] px-5 py-2.5 text-center text-[11px] font-medium uppercase tracking-wider text-slate-200">
          New Position
        </div>

        <div className="grid gap-4 p-5 sm:grid-cols-2 md:grid-cols-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="new-block-hk"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Block
            </label>
            <input
              id="new-block-hk"
              type="text"
              placeholder="e.g. 05A"
              className="h-10 rounded border border-slate-300 bg-white px-3 font-mono text-sm uppercase text-slate-800 outline-none focus:border-[#0d122b]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="new-bay-hk"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Bay
            </label>
            <input
              id="new-bay-hk"
              type="text"
              placeholder="e.g. 12"
              className="h-10 rounded border border-slate-300 bg-white px-3 font-mono text-sm uppercase text-slate-800 outline-none focus:border-[#0d122b]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="new-cell-hk"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Cell
            </label>
            <input
              id="new-cell-hk"
              type="text"
              placeholder="e.g. D"
              className="h-10 rounded border border-slate-300 bg-white px-3 font-mono text-sm uppercase text-slate-800 outline-none focus:border-[#0d122b]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="new-tier-hk"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Tier
            </label>
            <input
              id="new-tier-hk"
              type="text"
              placeholder="e.g. 3"
              className="h-10 rounded border border-slate-300 bg-white px-3 font-mono text-sm uppercase text-slate-800 outline-none focus:border-[#0d122b]"
            />
          </div>
        </div>
      </div>

      {/* Flat Number, Réserves & Submit */}
      <div className="rounded-lg border border-slate-200 bg-white p-5">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5 md:max-w-sm">
            <label
              htmlFor="flat-number-hk"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Flat Number
            </label>
            <select
              id="flat-number-hk"
              defaultValue=""
              className="h-10 rounded border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none focus:border-[#0d122b]"
            >
              <option value="" disabled>
                -- Select ITV --
              </option>
              <option value="ITV-01">ITV-01</option>
              <option value="ITV-02">ITV-02</option>
              <option value="ITV-03">ITV-03</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="reserves-hk"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Réserves
            </label>
            <textarea
              id="reserves-hk"
              rows={3}
              placeholder="Add any observations or remarks..."
              className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#0d122b]"
            />
          </div>

          <div className="flex justify-end pt-1">
            <button
              type="button"
              className="h-10 rounded bg-emerald-600 px-6 text-sm font-medium text-white transition hover:bg-emerald-700"
            >
              Valider le Déplacement
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
