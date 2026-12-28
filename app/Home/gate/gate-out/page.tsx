import Link from "next/link";

export default function GateOutPage() {
    return (
        <div className="mx-auto flex max-w-5xl flex-col gap-5 text-slate-900">
            {/* Breadcrumb & Title */}
            <div>
                <p className="text-xs text-slate-500">
                    <Link href="/Home/clients/gate" className="hover:underline">
                        Gate
                    </Link>{" "}
                    / <span className="font-medium text-slate-800">GATE OUT</span>
                </p>
                <h1 className="mt-1 text-xl font-semibold">Gate Out</h1>
            </div>

            {/* Search Card */}
            <div className="rounded-lg border border-slate-200 bg-white p-5">
                <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
                    <div className="flex flex-col gap-1.5">
                        <label
                            htmlFor="bat-out"
                            className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
                        >
                            BAT Number
                        </label>
                        <input
                            id="bat-out"
                            type="text"
                            placeholder="Enter BAT number"
                            className="h-10 rounded border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none focus:border-[#0d122b]"
                        />
                    </div>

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
                                <th className="px-5 py-3 font-medium">Truck #</th>
                                <th className="px-5 py-3 font-medium">BAT Num</th>
                                <th className="px-5 py-3 font-medium">Date IN</th>
                                <th className="px-5 py-3 font-medium">UserName IN</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 text-slate-700">
                            <tr className="divide-x divide-slate-200 hover:bg-slate-50">
                                <td className="px-5 py-3 font-mono font-medium text-slate-900">0850951906</td>
                                <td className="px-5 py-3 font-mono">097</td>
                                <td className="px-5 py-3 font-mono">13/12/2026 11:34:47</td>
                                <td className="px-5 py-3">TMOUMENE</td>
                            </tr>

                            <tr className="divide-x divide-slate-200 hover:bg-slate-50">
                                <td className="px-5 py-3 font-mono font-medium text-slate-900">0923351106</td>
                                <td className="px-5 py-3 font-mono">075</td>
                                <td className="px-5 py-3 font-mono">13/12/2026 11:33:31</td>
                                <td className="px-5 py-3">Tmoumene</td>
                            </tr>

                            <tr className="divide-x divide-slate-200 hover:bg-slate-50">
                                <td className="px-5 py-3 font-mono font-medium text-slate-900">0002951125</td>
                                <td className="px-5 py-3 font-mono">079</td>
                                <td className="px-5 py-3 font-mono">13/12/2026 11:31:48</td>
                                <td className="px-5 py-3">TMOUMENE</td>
                            </tr>

                            <tr className="divide-x divide-slate-200 hover:bg-slate-50">
                                <td className="px-5 py-3 font-mono font-medium text-slate-900">00742151606</td>
                                <td className="px-5 py-3 font-mono">013</td>
                                <td className="px-5 py-3 font-mono">13/12/2026 11:23:08</td>
                                <td className="px-5 py-3">TMOUMENE</td>
                            </tr>

                            <tr className="divide-x divide-slate-200 hover:bg-slate-50">
                                <td className="px-5 py-3 font-mono font-medium text-slate-900">0004051018</td>
                                <td className="px-5 py-3 font-mono">083</td>
                                <td className="px-5 py-3 font-mono">13/12/2026 11:21:54</td>
                                <td className="px-5 py-3">TMOUMENE</td>
                            </tr>

                            <tr className="divide-x divide-slate-200 hover:bg-slate-50">
                                <td className="px-5 py-3 font-mono font-medium text-slate-900">00013351116</td>
                                <td className="px-5 py-3 font-mono">015</td>
                                <td className="px-5 py-3 font-mono">13/12/2026 11:20:54</td>
                                <td className="px-5 py-3">TMOUMENE</td>
                            </tr>

                            <tr className="divide-x divide-slate-200 hover:bg-slate-50">
                                <td className="px-5 py-3 font-mono font-medium text-slate-900">00741651606</td>
                                <td className="px-5 py-3 font-mono">156</td>
                                <td className="px-5 py-3 font-mono">13/12/2026 11:11:13</td>
                                <td className="px-5 py-3">Tmoumene</td>
                            </tr>
                        </tbody>
                    </table>

                </div>
            </div>
        </div>
    );
}
