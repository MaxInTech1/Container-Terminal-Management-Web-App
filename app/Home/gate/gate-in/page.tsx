import Link from "next/link";

export default function GateInPage() {
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-5 text-slate-900">
      {/* Breadcrumb & Title */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-slate-500">
            <Link href="/Home/clients/gate" className="hover:underline">
              Gate
            </Link>{" "}
            / <span className="font-medium text-slate-800">GATE IN</span>
          </p>
          <h1 className="mt-1 text-xl font-semibold">Gate In</h1>
        </div>

        <button
          type="button"
          className="h-9 rounded bg-emerald-600 px-4 text-xs font-medium text-white transition hover:bg-emerald-700"
        >
          + New Transaction
        </button>
      </div>

      {/* Input Card */}
      <div className="rounded-lg border border-slate-200 bg-white p-5">
        <div className="grid gap-4 md:grid-cols-[180px_1fr_auto_1fr] md:items-end">
          {/* ITV */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="itv" className="text-[11px] font-medium uppercase tracking-wider text-slate-500">ITV</label>
            <select
              id="itv"
              defaultValue=""
              className="h-10 rounded border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none focus:border-[#0d122b]"
            >
              <option value="" disabled>Select ITV</option>
              <option value="ITV-01">ITV-01</option>
              <option value="ITV-02">ITV-02</option>
              <option value="ITV-03">ITV-03</option>
            </select>
          </div>

          {/* Search Reference */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="search" className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
              Container / Truck Ref
            </label>
            <input
              id="search"
              type="text"
              placeholder="e.g. 4599FE"
              className="h-10 rounded border border-slate-300 bg-white px-3 text-sm uppercase text-slate-800 outline-none focus:border-[#0d122b]"
            />
          </div>

          {/* Search Button */}
          <button
            type="button"
            className="h-10 rounded bg-[#0d122b] px-5 text-sm font-medium text-white transition hover:bg-[#18214d]"
          >
            Search
          </button>

          {/* BAT Number */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="bat" className="text-[11px] font-medium uppercase tracking-wider text-slate-500">BAT Number</label>
            <input
              id="bat"
              type="text"
              placeholder="Enter BAT number"
              className="h-10 rounded border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none focus:border-[#0d122b]"
            />
          </div>
        </div>
      </div>

      {/* Placeholder for Search Results */}
      <div className="rounded-lg border border-dashed border-slate-300 bg-white/60 p-8 text-center text-xs text-slate-500">
        Select an ITV and search by container or truck reference to load gate-in details.
      </div>
    </div>
  );
}
