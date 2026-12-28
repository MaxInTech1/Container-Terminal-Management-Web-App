import Link from "next/link";

export default function LiftOnRxPage() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-5 text-slate-900">
      {/* Breadcrumb & Title */}
      <div>
        <p className="text-xs text-slate-500">
          <Link href="/Home" className="hover:underline">
            Operations
          </Link>{" "}
          / <span className="font-medium text-slate-800">LIFT ON RX</span>
        </p>
        <h1 className="mt-1 text-xl font-semibold">Lift On RX</h1>
      </div>

      {/* Filters Card */}
      <div className="rounded-lg border border-slate-200 bg-white p-5">
        <div className="grid gap-4 md:grid-cols-[1fr_auto_180px] md:items-end">
          {/* BAT Number */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="bat-number-rx"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              BAT Number
            </label>
            <input
              id="bat-number-rx"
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
              htmlFor="engin-rx"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Engin
            </label>
            <select
              id="engin-rx"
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

      {/* Flat Number & External/Internal */}
      <div className="rounded-lg border border-slate-200 bg-white p-5">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="flat-number"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Flat Number
            </label>
            <input
              id="flat-number"
              type="text"
              placeholder="Enter flat number"
              className="h-10 rounded border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none focus:border-[#0d122b]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
              Type
            </span>
            <div className="flex h-10 items-center gap-6 rounded border border-slate-200 bg-slate-50 px-3 text-sm text-slate-800">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="rx-source"
                  value="Externe"
                  defaultChecked
                  className="accent-[#0d122b]"
                />
                <span>Externe</span>
              </label>

              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="rx-source"
                  value="Interne"
                  className="accent-[#0d122b]"
                />
                <span>Interne</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Réserves & Submit */}
      <div className="rounded-lg border border-slate-200 bg-white p-5">
        <div className="flex flex-col gap-3">
          <label
            htmlFor="reserves-rx"
            className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
          >
            Réserves
          </label>
          <textarea
            id="reserves-rx"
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
