import Link from "next/link";

export default function LiftOffFullPage() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-5 text-slate-900">
      {/* Breadcrumb & Title */}
      <div>
        <p className="text-xs text-slate-500">
          <Link href="/Home" className="hover:underline">
            Operations
          </Link>{" "}
          / <span className="font-medium text-slate-800">LIFT OFF FULL</span>
        </p>
        <h1 className="mt-1 text-xl font-semibold">Lift Off Full</h1>
      </div>

      {/* Filters Card */}
      <div className="rounded-lg border border-slate-200 bg-white p-5">
        <div className="grid gap-4 md:grid-cols-[1fr_auto_180px] md:items-end">
          {/* BAT Number */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="bat-number-full"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              BAT Number
            </label>
            <input
              id="bat-number-full"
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
              htmlFor="engin-full"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Engin
            </label>
            <select
              id="engin-full"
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

      {/* Seal Number */}
      <div className="rounded-lg border border-slate-200 bg-white p-5">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="seal-number"
            className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
          >
            Seal number (DP World)
          </label>
          <input
            id="seal-number"
            type="text"
            placeholder="Enter DP World seal number"
            className="h-10 rounded border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none focus:border-[#0d122b]"
          />
        </div>
      </div>

      {/* Réserves & Submit */}
      <div className="rounded-lg border border-slate-200 bg-white p-5">
        <div className="flex flex-col gap-3">
          <label
            htmlFor="reserves-full"
            className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
          >
            Réserves
          </label>
          <textarea
            id="reserves-full"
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
