import Link from "next/link";

export default function StackContainersPage() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-5 text-slate-900">
      {/* Breadcrumb & Title */}
      <div>
        <p className="text-xs text-slate-500">
          <Link href="/Home" className="hover:underline">
            Operations
          </Link>{" "}
          / <span className="font-medium text-slate-800">STACK CONTAINERS</span>
        </p>
        <h1 className="mt-1 text-xl font-semibold">Stack Containers</h1>
      </div>

      {/* Search Card */}
      <div className="rounded-lg border border-slate-200 bg-white p-5">
        <div className="grid gap-4 md:grid-cols-[1fr_auto_180px] md:items-end">
          {/* Conteneur */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="conteneur-stack"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Conteneur
            </label>
            <input
              id="conteneur-stack"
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
            Recherche
          </button>

          {/* Engin */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="engin-stack"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Engin
            </label>
            <select
              id="engin-stack"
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

      {/* Position */}
      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        <div className="border-b border-white/10 bg-[#0d122b] px-5 py-2.5 text-center text-[11px] font-medium uppercase tracking-wider text-slate-200">
          Position
        </div>

        <div className="grid gap-4 p-5 sm:grid-cols-2 md:grid-cols-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="stack-block"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Block
            </label>
            <input
              id="stack-block"
              type="text"
              placeholder="e.g. 05A"
              className="h-10 rounded border border-slate-300 bg-white px-3 font-mono text-sm uppercase text-slate-800 outline-none focus:border-[#0d122b]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="stack-bay"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Bay
            </label>
            <input
              id="stack-bay"
              type="text"
              placeholder="e.g. 12"
              className="h-10 rounded border border-slate-300 bg-white px-3 font-mono text-sm uppercase text-slate-800 outline-none focus:border-[#0d122b]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="stack-row"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Row
            </label>
            <input
              id="stack-row"
              type="text"
              placeholder="e.g. D"
              className="h-10 rounded border border-slate-300 bg-white px-3 font-mono text-sm uppercase text-slate-800 outline-none focus:border-[#0d122b]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="stack-tier"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Tier
            </label>
            <input
              id="stack-tier"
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
              htmlFor="flat-number-stack"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Flat Number
            </label>
            <select
              id="flat-number-stack"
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
              htmlFor="reserves-stack"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Réserves
            </label>
            <textarea
              id="reserves-stack"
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
              Valider l&apos;Entrée
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
