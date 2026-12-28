import Link from "next/link";

export default function ClientContainerPage() {
    return (
        <div className="mx-auto flex max-w-6xl flex-col gap-5 text-slate-900">
            {/* Breadcrumb & Title */}
            <div>
                <p className="text-xs text-slate-500">
                    <Link href="/Home" className="hover:underline">
                        Client area
                    </Link>{" "}
                    / <span className="font-medium text-slate-800">CONTAINER</span>
                </p>
                <h1 className="mt-1 text-xl font-semibold">Container</h1>
            </div>

            {/* Search Card */}
            <div className="rounded-lg border border-slate-200 bg-white p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
                    <div className="flex flex-1 flex-col gap-1.5">
                        <label
                            htmlFor="conteneur-client-lookup"
                            className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
                        >
                            Conteneur n°
                        </label>
                        <input
                            id="conteneur-client-lookup"
                            type="text"
                            placeholder="Enter container number (e.g. CMAU8563849)"
                            className="h-10 rounded border border-slate-300 bg-white px-3 font-mono text-sm uppercase text-slate-800 outline-none focus:border-[#0d122b]"
                        />
                    </div>

                    <button
                        type="button"
                        className="h-10 rounded bg-[#0d122b] px-5 text-sm font-medium text-white transition hover:bg-[#18214d]"
                    >
                        Afficher
                    </button>
                </div>
            </div>

            {/* Informations générales */}
            <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
                <div className="border-b border-white/10 bg-[#0d122b] px-5 py-2.5 text-center text-[11px] font-medium uppercase tracking-wider text-slate-200">
                    Informations générales
                </div>

                <div className="grid grid-cols-1 divide-y divide-slate-200 text-xs md:grid-cols-3 md:divide-x md:divide-y-0">
                    <div className="flex flex-col divide-y divide-slate-200">
                        <div className="px-4 py-3">
                            <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-500">
                                Emplacement
                            </span>
                            <span className="mt-1 block font-mono text-slate-800">—</span>
                        </div>
                        <div className="px-4 py-3">
                            <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-500">
                                Notify
                            </span>
                            <span className="mt-1 block text-slate-800">—</span>
                        </div>
                        <div className="px-4 py-3">
                            <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-500">
                                POL
                            </span>
                            <span className="mt-1 block font-mono text-slate-800">—</span>
                        </div>
                    </div>

                    <div className="flex flex-col divide-y divide-slate-200">
                        <div className="px-4 py-3">
                            <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-500">
                                ISO / Type / Etat
                            </span>
                            <span className="mt-1 block font-mono text-slate-800">—</span>
                        </div>
                        <div className="px-4 py-3">
                            <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-500">
                                Transitaire
                            </span>
                            <span className="mt-1 block text-slate-800">—</span>
                        </div>
                        <div className="px-4 py-3">
                            <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-500">
                                Voyage n° · Gros · Operateur
                            </span>
                            <span className="mt-1 block font-mono text-slate-800">—</span>
                        </div>
                    </div>

                    <div className="flex flex-col divide-y divide-slate-200">
                        <div className="px-4 py-3">
                            <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-500">
                                BL / Article
                            </span>
                            <span className="mt-1 block font-mono text-slate-800">—</span>
                        </div>
                        <div className="px-4 py-3">
                            <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-500">
                                Navire
                            </span>
                            <span className="mt-1 block text-slate-800">—</span>
                        </div>
                        <div className="px-4 py-3">
                            <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-500">
                                Accosté le
                            </span>
                            <span className="mt-1 block font-mono text-slate-800">—</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Détails conteneur */}
            <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
                <div className="border-b border-white/10 bg-[#0d122b] px-5 py-2.5 text-center text-[11px] font-medium uppercase tracking-wider text-slate-200">
                    Détails conteneur
                </div>

                <div className="divide-y divide-slate-200 text-xs">
                    {/* Goods & Seal */}
                    <div className="grid grid-cols-1 divide-y divide-slate-200 md:grid-cols-3 md:divide-x md:divide-y-0">
                        <div className="px-4 py-3 md:col-span-2">
                            <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-500">
                                Marchandise (Goods)
                            </span>
                            <span className="mt-1 block text-slate-800">—</span>
                        </div>
                        <div className="px-4 py-3">
                            <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-500">
                                Scellement n°
                            </span>
                            <span className="mt-1 block font-mono text-slate-800">—</span>
                        </div>
                    </div>

                    {/* Weight, Quantity, Tare */}
                    <div className="grid grid-cols-1 divide-y divide-slate-200 md:grid-cols-3 md:divide-x md:divide-y-0">
                        <div className="px-4 py-3">
                            <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-500">
                                Poids
                            </span>
                            <span className="mt-1 block font-mono text-slate-800">—</span>
                        </div>
                        <div className="px-4 py-3">
                            <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-500">
                                Quantité
                            </span>
                            <span className="mt-1 block font-mono text-slate-800">—</span>
                        </div>
                        <div className="px-4 py-3">
                            <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-500">
                                Tare
                            </span>
                            <span className="mt-1 block font-mono text-slate-800">—</span>
                        </div>
                    </div>

                    {/* Condition Flags */}
                    <div className="grid grid-cols-1 divide-y divide-slate-200 md:grid-cols-3 md:divide-x md:divide-y-0">
                        <div className="flex items-center gap-2 bg-red-50 px-4 py-3 text-red-900">
                            <input
                                type="checkbox"
                                disabled
                                className="h-3.5 w-3.5 rounded border-red-300 accent-red-700"
                            />
                            <span className="font-medium">Dangereux</span>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 bg-blue-50 px-4 py-3 text-blue-950">
                            <label className="flex items-center gap-2 font-medium">
                                <input
                                    type="checkbox"
                                    disabled
                                    className="h-3.5 w-3.5 rounded border-blue-300 accent-blue-700"
                                />
                                <span>Frigo Temp</span>
                                <span className="font-mono text-blue-800">[ — ]</span>
                            </label>

                            <div className="flex items-center gap-3 text-[11px]">
                                <label className="flex items-center gap-1">
                                    <input type="radio" name="temp-unit" disabled />
                                    <span>°C</span>
                                </label>
                                <label className="flex items-center gap-1">
                                    <input type="radio" name="temp-unit" disabled />
                                    <span>°F</span>
                                </label>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 bg-amber-50 px-4 py-3 text-amber-950">
                            <input
                                type="checkbox"
                                disabled
                                className="h-3.5 w-3.5 rounded border-amber-300 accent-amber-700"
                            />
                            <span className="font-medium">OOG</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Historique des mouvements */}
            {/* Historique des mouvements */}
            <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
                <div className="border-b border-white/10 bg-[#0d122b] px-5 py-2.5 text-center text-[11px] font-medium uppercase tracking-wider text-slate-200">
                    Historique des mouvements
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                        <thead className="border-b border-white/10 bg-[#0d122b] text-[11px] uppercase tracking-wider text-slate-200">
                            <tr className="divide-x divide-white/10">
                                <th className="px-4 py-3 font-medium">Ordre</th>
                                <th className="px-4 py-3 font-medium">Date_Mvt</th>
                                <th className="px-4 py-3 font-medium">Operation</th>
                                <th className="px-4 py-3 font-medium">Etat</th>
                                <th className="px-4 py-3 font-medium">Emplacement</th>
                                <th className="px-4 py-3 font-medium">Camion</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 text-slate-700">
                            <tr className="divide-x divide-slate-200 hover:bg-slate-50">
                                <td className="px-4 py-2.5 font-mono">2</td>
                                <td className="px-4 py-2.5 font-mono">06/12/2026 05:52:23</td>
                                <td className="px-4 py-2.5">Entrée au Parc</td>
                                <td className="px-4 py-2.5 font-mono">P</td>
                                <td className="px-4 py-2.5 font-mono">06A10D 3</td>
                                <td className="px-4 py-2.5 font-mono">TT003</td>
                            </tr>

                            <tr className="divide-x divide-slate-200 hover:bg-slate-50">
                                <td className="px-4 py-2.5 font-mono">1</td>
                                <td className="px-4 py-2.5 font-mono">06/12/2026 05:46:46</td>
                                <td className="px-4 py-2.5">Débarqué à Quai</td>
                                <td className="px-4 py-2.5 font-mono">P</td>
                                <td className="px-4 py-2.5 font-mono">—</td>
                                <td className="px-4 py-2.5 font-mono">—</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    );
}
