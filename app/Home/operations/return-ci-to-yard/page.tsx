import Link from "next/link";

export default function ReturnCiToYardPage() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-5 text-slate-900">
      {/* Breadcrumb & Title */}
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-xs text-slate-500">
            <Link href="/Home" className="hover:underline">
              Operations
            </Link>{" "}
            / <span className="font-medium text-slate-800">RETURN (CI-TO YARD)</span>
          </p>
          <h1 className="mt-1 text-xl font-semibold">Return (CI-To Yard)</h1>
        </div>

        <span className="rounded border border-slate-200 bg-white px-2.5 py-0.5 text-xs font-medium text-slate-700">
          Total rows: 9
        </span>
      </div>

      {/* Search Card */}
      <div className="rounded-lg border border-slate-200 bg-white p-5">
        <div className="grid gap-4 md:grid-cols-[1fr_auto_180px] md:items-end">
          {/* Conteneur */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="conteneur-return"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Conteneur
            </label>
            <input
              id="conteneur-return"
              type="text"
              placeholder="Enter container number"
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

          {/* Engin */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="engin-return"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Engin
            </label>
            <select
              id="engin-return"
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
                <th className="px-3 py-3 font-medium">Conteneur</th>
                <th className="px-3 py-3 font-medium">ISO</th>
                <th className="px-3 py-3 font-medium">Type</th>
                <th className="px-3 py-3 font-medium">Poids</th>
                <th className="px-3 py-3 font-medium">OOG</th>
                <th className="px-3 py-3 font-medium">DGX</th>
                <th className="px-3 py-3 font-medium">FRIGO</th>
                <th className="px-3 py-3 font-medium">Owner</th>
                <th className="px-3 py-3 font-medium">BL</th>
                <th className="px-3 py-3 font-medium">Client</th>
                <th className="px-3 py-3 font-medium">Zone</th>
                <th className="px-3 py-3 font-medium">IsVisited</th>
                <th className="px-3 py-3 font-medium">IE</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              <tr className="divide-x divide-slate-200 hover:bg-slate-50">
                <td className="px-3 py-2.5 font-mono font-medium text-slate-900">MASU2385960</td>
                <td className="px-3 py-2.5 font-mono">22G1</td>
                <td className="px-3 py-2.5 font-mono">20</td>
                <td className="px-3 py-2.5 font-mono">14336</td>
                <td className="px-3 py-2.5">N</td>
                <td className="px-3 py-2.5">N</td>
                <td className="px-3 py-2.5">N</td>
                <td className="px-3 py-2.5">CMA</td>
                <td className="px-3 py-2.5 font-mono">CHN4041796</td>
                <td className="px-3 py-2.5">BEIJING YILONG HENGYE OIL TECHNICAL CO.</td>
                <td className="px-3 py-2.5">Zone de visite 02 (Parc 02)</td>
                <td className="px-3 py-2.5 font-mono">0</td>
                <td className="px-3 py-2.5 font-mono">I</td>
              </tr>

              <tr className="divide-x divide-slate-200 hover:bg-slate-50">
                <td className="px-3 py-2.5 font-mono font-medium text-slate-900">CMAU6772330</td>
                <td className="px-3 py-2.5 font-mono">45G1</td>
                <td className="px-3 py-2.5 font-mono">40</td>
                <td className="px-3 py-2.5 font-mono">11028</td>
                <td className="px-3 py-2.5">N</td>
                <td className="px-3 py-2.5">N</td>
                <td className="px-3 py-2.5">N</td>
                <td className="px-3 py-2.5">CMA</td>
                <td className="px-3 py-2.5 font-mono">CHN4129074</td>
                <td className="px-3 py-2.5">EXTRA METAL SARL</td>
                <td className="px-3 py-2.5">Zone de visite 02 (Parc 02)</td>
                <td className="px-3 py-2.5 font-mono">0</td>
                <td className="px-3 py-2.5 font-mono">I</td>
              </tr>

              <tr className="divide-x divide-slate-200 hover:bg-slate-50">
                <td className="px-3 py-2.5 font-mono font-medium text-slate-900">TGHU6338615</td>
                <td className="px-3 py-2.5 font-mono">45G1</td>
                <td className="px-3 py-2.5 font-mono">40</td>
                <td className="px-3 py-2.5 font-mono">19676</td>
                <td className="px-3 py-2.5">N</td>
                <td className="px-3 py-2.5">N</td>
                <td className="px-3 py-2.5">N</td>
                <td className="px-3 py-2.5">CMA</td>
                <td className="px-3 py-2.5 font-mono">CHN4129074</td>
                <td className="px-3 py-2.5">EXTRA METAL SARL</td>
                <td className="px-3 py-2.5">Zone de visite 02 (Parc 02)</td>
                <td className="px-3 py-2.5 font-mono">0</td>
                <td className="px-3 py-2.5 font-mono">I</td>
              </tr>

            </tbody>
          </table>
        </div>
      </div>

      {/* Flat Number, Scellé & Réserves */}
      <div className="rounded-lg border border-slate-200 bg-white p-5">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="flat-number-itv"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Flat Number
            </label>
            <select
              id="flat-number-itv"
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
              htmlFor="scelle-return"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Scellé n°
            </label>
            <input
              id="scelle-return"
              type="text"
              placeholder="Enter seal number"
              className="h-10 rounded border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none focus:border-[#0d122b]"
            />
          </div>

          <div className="flex flex-col gap-1.5 md:col-span-2">
            <label
              htmlFor="reserves-return"
              className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
            >
              Réserves
            </label>
            <textarea
              id="reserves-return"
              rows={3}
              placeholder="Add any observations or remarks..."
              className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#0d122b]"
            />
          </div>
        </div>
      </div>

      {/* New Position & Submit */}
      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        <div className="border-b border-white/10 bg-[#0d122b] px-5 py-2.5 text-center text-[11px] font-medium uppercase tracking-wider text-slate-200">
          New Position
        </div>

        <div className="p-5">
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="block-return"
                className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
              >
                Block
              </label>
              <input
                id="block-return"
                type="text"
                placeholder="e.g. 02"
                className="h-10 rounded border border-slate-300 bg-white px-3 text-sm uppercase text-slate-800 outline-none focus:border-[#0d122b]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="bay-return"
                className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
              >
                Bay
              </label>
              <input
                id="bay-return"
                type="text"
                placeholder="e.g. 12"
                className="h-10 rounded border border-slate-300 bg-white px-3 text-sm uppercase text-slate-800 outline-none focus:border-[#0d122b]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="row-return"
                className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
              >
                Row
              </label>
              <input
                id="row-return"
                type="text"
                placeholder="e.g. D"
                className="h-10 rounded border border-slate-300 bg-white px-3 text-sm uppercase text-slate-800 outline-none focus:border-[#0d122b]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="tier-return"
                className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
              >
                Tier
              </label>
              <input
                id="tier-return"
                type="text"
                placeholder="e.g. 3"
                className="h-10 rounded border border-slate-300 bg-white px-3 text-sm uppercase text-slate-800 outline-none focus:border-[#0d122b]"
              />
            </div>
          </div>

          <div className="mt-5 flex justify-end border-t border-slate-100 pt-4">
            <button
              type="button"
              className="h-10 rounded bg-emerald-600 px-6 text-sm font-medium text-white transition hover:bg-emerald-700"
            >
              Valider le Retour
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
