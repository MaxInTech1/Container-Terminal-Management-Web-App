import Link from "next/link"
export default function Sidebar() {
    return (
        <aside aria-label="Menu" className="flex h-screen w-52 shrink-0 flex-col bg-[#0d122b] px-4 py-4 text-white">
            
            <div className="mb-5 flex shrink-0 items-center gap-2.5 border-b border-white/10 pb-3">
                <img src="/dpworld_djen_djen.png" alt="DP World Logo" className="h-9 w-auto shrink-0 object-contain" />
            </div>

            <nav className="flex flex-1 flex-col gap-4 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {/* OPERATIONS */}
                <div>
                    <h2 className="mb-1.5 text-center text-[10px] font-semibold uppercase tracking-wider text-slate-400">OPERATIONS</h2>

                    <div className="flex flex-col gap-1 text-left">
                        <Link href="/Home/operations/Discharging" className="block rounded px-1.5 py-0.5 text-[11px] font-medium text-slate-200 transition hover:bg-white/10 hover:text-white">DISCHARGING</Link>
                        <Link href="/Home/operations/Loading" className="block rounded px-1.5 py-0.5 text-[11px] font-medium text-slate-200 transition hover:bg-white/10 hover:text-white">LOADING</Link>
                        <Link href="/Home/operations/StackContainers" className="block rounded px-1.5 py-0.5 text-[11px] font-medium text-slate-200 transition hover:bg-white/10 hover:text-white">STACK CONTAINERS</Link>
                        <Link href="/Home/operations/Moves" className="block rounded px-1.5 py-0.5 text-[11px] font-medium text-slate-200 transition hover:bg-white/10 hover:text-white">MOVES</Link>
                        <Link href="/Home/operations/HouseKeeping" className="block rounded px-1.5 py-0.5 text-[11px] font-medium text-slate-200 transition hover:bg-white/10 hover:text-white">House Keeping</Link>
                        <Link href="/Home/operations/MoveToVisit" className="block rounded px-1.5 py-0.5 text-[11px] font-medium text-slate-200 transition hover:bg-white/10 hover:text-white">MOVE TO VISIT</Link>
                        <Link href="/Home/operations/Visits" className="block rounded px-1.5 py-0.5 text-[11px] font-medium text-slate-200 transition hover:bg-white/10 hover:text-white">VISITS</Link>
                    </div>
                </div>

                {/* LOGISTICS & GATE */}
                <div>
                    <h2 className="mb-1.5 text-center text-[10px] font-semibold uppercase tracking-wider text-slate-400">LOGISTICS &amp; GATE</h2>

                    <div className="flex flex-col gap-1 text-left">
                        <Link href="/Home/logistics/LiftOn" className="block rounded px-1.5 py-0.5 text-[11px] font-medium text-slate-200 transition hover:bg-white/10 hover:text-white">LIFT ON</Link>
                        <Link href="/Home/logistics/LiftOnRX" className="block rounded px-1.5 py-0.5 text-[11px] font-medium text-slate-200 transition hover:bg-white/10 hover:text-white">LIFT ON RX</Link>
                        <Link href="/Home/logistics/LiftOnRO" className="block rounded px-1.5 py-0.5 text-[11px] font-medium text-slate-200 transition hover:bg-white/10 hover:text-white">LIFT ON RO</Link>
                        <Link href="/Home/logistics/LiftOffFull" className="block rounded px-1.5 py-0.5 text-[11px] font-medium text-slate-200 transition hover:bg-white/10 hover:text-white">LIFT OFF FULL</Link>
                        <Link href="/Home/logistics/LiftOffEmpty" className="block rounded px-1.5 py-0.5 text-[11px] font-medium text-slate-200 transition hover:bg-white/10 hover:text-white">LIFT OFF EMPTY</Link>
                        <Link href="/Home/logistics/ContainersFlota" className="block rounded px-1.5 py-0.5 text-[11px] font-medium text-slate-200 transition hover:bg-white/10 hover:text-white">CONTAINERS FLOTA</Link>
                        <Link href="/Home/logistics/ContainersSSR" className="block rounded px-1.5 py-0.5 text-[11px] font-medium text-slate-200 transition hover:bg-white/10 hover:text-white">CONTAINERS SSR</Link>
                    </div>
                </div>

                {/* CLIENT & GATE */}
                <div>
                    <h2 className="mb-1.5 text-center text-[10px] font-semibold uppercase tracking-wider text-slate-400">CLIENT &amp; GATE</h2>
                    
                    <div className="flex flex-col gap-1 text-left">
                        <Link href="/Home/clients/ClientArea" className="block rounded px-1.5 py-0.5 text-[11px] font-medium text-slate-200 transition hover:bg-white/10 hover:text-white">Client Area</Link>
                        <Link href="/Home/clients/Reports" className="block rounded px-1.5 py-0.5 text-[11px] font-medium text-slate-200 transition hover:bg-white/10 hover:text-white">Reports</Link>
                        <Link href="/Home/clients/gate" className="block rounded px-1.5 py-0.5 text-[11px] font-medium text-slate-200 transition hover:bg-white/10 hover:text-white">Gate</Link>
                        <Link href="/Home/clients/gate-in" className="block rounded px-1.5 py-0.5 text-[11px] font-medium text-slate-200 transition hover:bg-white/10 hover:text-white">GATE IN</Link>
                        <Link href="/Home/clients/swapping" className="block rounded px-1.5 py-0.5 text-[11px] font-medium text-slate-200 transition hover:bg-white/10 hover:text-white">Swapping</Link>
                        <Link href="/Home/clients/gate-out" className="block rounded px-1.5 py-0.5 text-[11px] font-medium text-slate-200 transition hover:bg-white/10 hover:text-white">GATE OUT</Link>
                    </div>
                </div>
            </nav>
        </aside>
    );
}