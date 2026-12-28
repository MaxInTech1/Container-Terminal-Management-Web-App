"use client";

import Link from "next/link";
import { useState } from "react";

const linkClass ="block rounded px-1.5 py-0.5 text-[11px] font-medium text-slate-200 transition hover:bg-white/10 hover:text-white";

export default function Sidebar() {
    const [open, setOpen] = useState(true);

    return (
        <>
            {!open && (
                <button
                    type="button"
                    onClick={() => setOpen(true)}
                    title="Open sidebar"
                    className="fixed left-3 top-3 z-30 flex h-9 w-9 items-center justify-center rounded-full bg-[#0d122b] text-white shadow transition hover:bg-white/10"
                >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                        <rect x="3" y="4" width="18" height="16" rx="3" />
                        <line x1="9" y1="4" x2="9" y2="20" />
                    </svg>
                </button>
            )}

            <aside
                aria-label="Menu"
                aria-hidden={!open}
                className={`flex h-screen w-52 shrink-0 flex-col overflow-hidden bg-[#0d122b] text-white transition-[max-width,padding,opacity] duration-200 ease-in-out ${
                    open
                        ? "max-w-52 px-4 py-4 opacity-100"
                        : "pointer-events-none max-w-0 px-0 py-4 opacity-0"
                }`}
            >
                <div className="mb-5 flex shrink-0 items-center gap-2.5 border-b border-white/10 pb-3">
                    <img src="/dpworld_djen_djen.png" alt="DP World Logo" className="h-9 w-auto shrink-0 object-contain" />

                    <button
                        type="button"
                        onClick={() => setOpen(false)}
                        title="Close sidebar"
                        className="flex h-8 w-8 items-center justify-center rounded-full text-slate-300 transition hover:bg-white/10 hover:text-white"
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                            <rect x="3" y="4" width="18" height="16" rx="3" />
                            <line x1="9" y1="4" x2="9" y2="20" />
                        </svg>
                    </button>
                </div>

                <nav className="flex flex-1 flex-col gap-4 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    {/* Admin */}
                    <div>
                        <h2 className="mb-1.5 text-center text-[10px] font-semibold uppercase tracking-wider text-slate-400">ADMIN</h2>

                        <div className="flex flex-col gap-1 text-left">
                            <Link href="/Home/adim/AddUser" className={linkClass}>ADD USER</Link>
                            <Link href="/Home/adim/UserManagement" className={linkClass}>USERS MANAGEMENT</Link>
                            <Link href="/Home/adim/UserManagement" className={linkClass}>USERS MANAGEMENT</Link>
                            <Link href="/Home/adim/Roles" className={linkClass}>ROLE/USER</Link>
                            <Link href="/Home/adim/Groups" className={linkClass}>ROLE/GROUP</Link>
                            <Link href="/Home/adim/ChangePassword" className={linkClass}>CHANGE PASSWORD</Link>
                        </div>
                    </div>
                    {/* OPERATIONS */}
                    <div>
                        <h2 className="mb-1.5 text-center text-[10px] font-semibold uppercase tracking-wider text-slate-400">OPERATIONS</h2>

                        <div className="flex flex-col gap-1 text-left">
                            <Link href="/Home/operations/StackContainers" className={linkClass}>STACK CONTAINERS</Link>
                            <Link href="/Home/operations/Moves" className={linkClass}>MOVES</Link>
                            <Link href="/Home/operations/HouseKeeping" className={linkClass}>HOUSE KEEPING</Link>
                            <Link href="/Home/operations/MoveToVisit" className={linkClass}>MOVE TO VISIT</Link>
                            <Link href="/Home/operations/Visits" className={linkClass}>VISITS</Link>
                            <Link href="/Home/operations/return-ci-to-yard " className={linkClass}>RETURN (CI-To Yard)</Link>
                            <Link href="/Home/operations/LiftOn" className={linkClass}>LIFT ON</Link>
                            <Link href="/Home/operations/LiftOnRX" className={linkClass}>LIFT ON RX</Link>
                            <Link href="/Home/operations/LiftOffFull" className={linkClass}>LIFT OFF FULL</Link>
                            <Link href="/Home/operations/LiftOffEmpty" className={linkClass}>LIFT OFF EMPTY</Link>
                            <Link href="/Home/operations/ContainersSSR" className={linkClass}>CONTAINERS SSR</Link>
                            <Link href="/Home/operations/ContainersFlota" className={linkClass}>CONTAINERS FLOTA</Link>
                        </div>
                    </div>

                    {/* CLIENT */}
                    <div>
                        <h2 className="mb-1.5 text-center text-[10px] font-semibold uppercase tracking-wider text-slate-400">CLIENT AREA</h2>

                        <div className="flex flex-col gap-1 text-left">
                            <Link href="/Home/clients/Container" className={linkClass}>CONTAINER</Link>
                            <Link href="/Home/clients/Reports" className={linkClass}>REPORTS</Link>
                        </div>
                    </div>

                    {/* GATE */}

                    <div>
                        <h2 className="mb-1.5 text-center text-[10px] font-semibold uppercase tracking-wider text-slate-400">GATE</h2>

                        <div className="flex flex-col gap-1 text-left">
                            <Link href="/Home/gate/gate-in" className={linkClass}>GATE IN</Link>
                            <Link href="/Home/gate/gate-out" className={linkClass}>GATE OUT</Link>
                        </div>
                    </div>
                </nav>
            </aside>
        </>
    );
}
