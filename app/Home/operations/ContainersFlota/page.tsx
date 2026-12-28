import Link from "next/link";

export default function ContainersFlotantsPage() {
    return (
        <div className="mx-auto flex max-w-6xl flex-col gap-5 text-slate-900">
            {/* Breadcrumb & Title */}
            <div>
                <p className="text-xs text-slate-500">
                    <Link href="/Home" className="hover:underline">
                        Operations
                    </Link>{" "}
                    / <span className="font-medium text-slate-800">CONTAINERS FLOTANTS</span>
                </p>
                <h1 className="mt-1 text-xl font-semibold">Containers Flotants</h1>
            </div>

            {/* Search Card */}
            <div className="rounded-lg border border-slate-200 bg-white p-5">
                <div className="grid gap-4 md:grid-cols-[1fr_auto_180px] md:items-end">
                    {/* Conteneur */}
                    <div className="flex flex-col gap-1.5">
                        <label
                            htmlFor="conteneur-flotant"
                            className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
                        >
                            Conteneur
                        </label>
                        <input
                            id="conteneur-flotant"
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
                            htmlFor="engin-flotant"
                            className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
                        >
                            Engin
                        </label>
                        <select
                            id="engin-flotant"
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

            {/* Scellé & Réserves */}
            <div className="rounded-lg border border-slate-200 bg-white p-5">
                <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1.5">
                        <label
                            htmlFor="scelle-flotant"
                            className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
                        >
                            Scellé n°
                        </label>
                        <input
                            id="scelle-flotant"
                            type="text"
                            placeholder="Enter seal number"
                            className="h-10 rounded border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none focus:border-[#0d122b]"
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label
                            htmlFor="reserves-flotant"
                            className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
                        >
                            Réserves
                        </label>
                        <textarea
                            id="reserves-flotant"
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
                                htmlFor="block"
                                className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
                            >
                                Block
                            </label>
                            <input
                                id="block"
                                type="text"
                                placeholder="e.g. 05A"
                                className="h-10 rounded border border-slate-300 bg-white px-3 text-sm uppercase text-slate-800 outline-none focus:border-[#0d122b]"
                            />
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label
                                htmlFor="bay"
                                className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
                            >
                                Bay
                            </label>
                            <input
                                id="bay"
                                type="text"
                                placeholder="e.g. 12"
                                className="h-10 rounded border border-slate-300 bg-white px-3 text-sm uppercase text-slate-800 outline-none focus:border-[#0d122b]"
                            />
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label
                                htmlFor="row"
                                className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
                            >
                                Row
                            </label>
                            <input
                                id="row"
                                type="text"
                                placeholder="e.g. D"
                                className="h-10 rounded border border-slate-300 bg-white px-3 text-sm uppercase text-slate-800 outline-none focus:border-[#0d122b]"
                            />
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label
                                htmlFor="tier"
                                className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
                            >
                                Tier
                            </label>
                            <input
                                id="tier"
                                type="text"
                                placeholder="e.g. 3"
                                className="h-10 rounded border border-slate-300 bg-white px-3 text-sm uppercase text-slate-800 outline-none focus:border-[#0d122b]"
                            />
                        </div>
                    </div>

                    <div className="mt-5 flex justify-end border-t border-slate-100 pt-4">
                        <button
                            type="button"
                            className="h-10 rounded bg-emerald-600 px-6 text-sm font-medium text-white transition hover:bg-[#18214d]"
                        >
                            Valider le Retour
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
