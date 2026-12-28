import Link from "next/link";

export default function UserManagementPage() {
    return (
        <div className="mx-auto flex max-w-6xl flex-col gap-5 text-slate-900">
            {/* Breadcrumb & Title */}
            <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                    <p className="text-xs text-slate-500">
                        <Link href="/Home" className="hover:underline">
                            Admin
                        </Link>{" "}
                        /{" "}
                        <span className="font-medium text-slate-800">
                            USERS ACCOUNT MANAGEMENT
                        </span>
                    </p>
                    <h1 className="mt-1 text-xl font-semibold">Users Account Management</h1>
                </div>

                {/* Summary Counters */}
                <div className="flex flex-wrap items-center gap-3 text-xs">
                    <span className="rounded border border-slate-200 bg-white px-3 py-1 text-slate-600">
                        Registered users:{" "}
                        <strong className="font-mono font-semibold text-slate-900">165</strong>
                    </span>
                    <span className="rounded border border-emerald-200 bg-emerald-50 px-3 py-1 text-emerald-800">
                        Online now:{" "}
                        <strong className="font-mono font-semibold text-emerald-900">1</strong>
                    </span>
                </div>
            </div>

            {/* Filters Card */}
            <div className="rounded-lg border border-slate-200 bg-white p-5">
                <div className="flex flex-col gap-5">
                    {/* A-Z Letter Filter */}
                    <div className="flex flex-col gap-2">
                        <span className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                            Filter by first letter
                        </span>
                        <div className="flex flex-wrap gap-1.5 text-xs font-medium">
                            <button type="button" className="h-8 w-8 rounded border border-slate-200 bg-white text-slate-700 hover:border-[#0d122b] hover:bg-slate-50">A</button>
                            <button type="button" className="h-8 w-8 rounded border border-slate-200 bg-white text-slate-700 hover:border-[#0d122b] hover:bg-slate-50">B</button>
                            <button type="button" className="h-8 w-8 rounded border border-slate-200 bg-white text-slate-700 hover:border-[#0d122b] hover:bg-slate-50">C</button>
                            <button type="button" className="h-8 w-8 rounded border border-slate-200 bg-white text-slate-700 hover:border-[#0d122b] hover:bg-slate-50">D</button>
                            <button type="button" className="h-8 w-8 rounded border border-slate-200 bg-white text-slate-700 hover:border-[#0d122b] hover:bg-slate-50">E</button>
                            <button type="button" className="h-8 w-8 rounded border border-slate-200 bg-white text-slate-700 hover:border-[#0d122b] hover:bg-slate-50">F</button>
                            <button type="button" className="h-8 w-8 rounded border border-slate-200 bg-white text-slate-700 hover:border-[#0d122b] hover:bg-slate-50">G</button>
                            <button type="button" className="h-8 w-8 rounded border border-slate-200 bg-white text-slate-700 hover:border-[#0d122b] hover:bg-slate-50">H</button>
                            <button type="button" className="h-8 w-8 rounded border border-slate-200 bg-white text-slate-700 hover:border-[#0d122b] hover:bg-slate-50">I</button>
                            <button type="button" className="h-8 w-8 rounded border border-slate-200 bg-white text-slate-700 hover:border-[#0d122b] hover:bg-slate-50">J</button>
                            <button type="button" className="h-8 w-8 rounded border border-slate-200 bg-white text-slate-700 hover:border-[#0d122b] hover:bg-slate-50">K</button>
                            <button type="button" className="h-8 w-8 rounded border border-slate-200 bg-white text-slate-700 hover:border-[#0d122b] hover:bg-slate-50">L</button>
                            <button type="button" className="h-8 w-8 rounded border border-slate-200 bg-white text-slate-700 hover:border-[#0d122b] hover:bg-slate-50">M</button>
                            <button type="button" className="h-8 w-8 rounded border border-slate-200 bg-white text-slate-700 hover:border-[#0d122b] hover:bg-slate-50">N</button>
                            <button type="button" className="h-8 w-8 rounded border border-slate-200 bg-white text-slate-700 hover:border-[#0d122b] hover:bg-slate-50">O</button>
                            <button type="button" className="h-8 w-8 rounded border border-slate-200 bg-white text-slate-700 hover:border-[#0d122b] hover:bg-slate-50">P</button>
                            <button type="button" className="h-8 w-8 rounded border border-slate-200 bg-white text-slate-700 hover:border-[#0d122b] hover:bg-slate-50">Q</button>
                            <button type="button" className="h-8 w-8 rounded border border-slate-200 bg-white text-slate-700 hover:border-[#0d122b] hover:bg-slate-50">R</button>
                            <button type="button" className="h-8 w-8 rounded border border-slate-200 bg-white text-slate-700 hover:border-[#0d122b] hover:bg-slate-50">S</button>
                            <button type="button" className="h-8 w-8 rounded border border-slate-200 bg-white text-slate-700 hover:border-[#0d122b] hover:bg-slate-50">T</button>
                            <button type="button" className="h-8 w-8 rounded border border-slate-200 bg-white text-slate-700 hover:border-[#0d122b] hover:bg-slate-50">U</button>
                            <button type="button" className="h-8 w-8 rounded border border-slate-200 bg-white text-slate-700 hover:border-[#0d122b] hover:bg-slate-50">V</button>
                            <button type="button" className="h-8 w-8 rounded border border-slate-200 bg-white text-slate-700 hover:border-[#0d122b] hover:bg-slate-50">W</button>
                            <button type="button" className="h-8 w-8 rounded border border-slate-200 bg-white text-slate-700 hover:border-[#0d122b] hover:bg-slate-50">X</button>
                            <button type="button" className="h-8 w-8 rounded border border-slate-200 bg-white text-slate-700 hover:border-[#0d122b] hover:bg-slate-50">Y</button>
                            <button type="button" className="h-8 w-8 rounded border border-slate-200 bg-white text-slate-700 hover:border-[#0d122b] hover:bg-slate-50">Z</button>
                            <button
                                type="button"
                                className="h-8 rounded border border-[#0d122b] bg-[#0d122b] px-3 text-white hover:bg-[#18214d]"
                            >
                                All
                            </button>
                        </div>
                    </div>

                    {/* Search by partial username or e-mail */}
                    <div className="border-t border-slate-100 pt-4">
                        <label
                            htmlFor="user-search-input"
                            className="mb-2 block text-[11px] font-medium uppercase tracking-wider text-slate-500"
                        >
                            Search users by partial username or e-mail
                        </label>
                        <div className="grid gap-3 md:grid-cols-[160px_auto_1fr_auto] md:items-center">
                            <select
                                id="user-search-field"
                                defaultValue="UserName"
                                className="h-10 rounded border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none focus:border-[#0d122b]"
                            >
                                <option value="UserName">UserName</option>
                                <option value="Email">E-mail</option>
                            </select>

                            <span className="text-xs font-medium text-slate-500">contains</span>

                            <input
                                id="user-search-input"
                                type="text"
                                placeholder="Enter username or e-mail..."
                                className="h-10 rounded border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none focus:border-[#0d122b]"
                            />

                            <button
                                type="button"
                                className="h-10 rounded bg-[#0d122b] px-5 text-sm font-medium text-white transition hover:bg-[#18214d]"
                            >
                                Search
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Users Table */}
            <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                        <thead className="border-b border-white/10 bg-[#0d122b] text-[11px] uppercase tracking-wider text-slate-200">
                            <tr className="divide-x divide-white/10">
                                <th className="px-4 py-3 font-medium">User Name</th>
                                <th className="px-4 py-3 font-medium">E-mail</th>
                                <th className="px-4 py-3 font-medium">Created</th>
                                <th className="px-4 py-3 font-medium">Last activity</th>
                                <th className="px-4 py-3 text-center font-medium">Approved</th>
                                <th className="px-4 py-3 text-center font-medium">Edit</th>
                                <th className="px-4 py-3 text-center font-medium">Delete</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 text-slate-700">
                            <tr className="divide-x divide-slate-200 hover:bg-slate-50">
                                <td className="px-4 py-3 font-medium text-slate-900">—</td>
                                <td className="px-4 py-3 font-mono text-slate-600">
                                    ewrrgegrgr@gmail.com
                                </td>
                                <td className="px-4 py-3 font-mono">04/24/24 3:47</td>
                                <td className="px-4 py-3 font-mono">11/09/25 3:34</td>
                                <td className="px-4 py-3 text-center">
                                    <input
                                        type="checkbox"
                                        defaultChecked
                                        aria-label="Approved"
                                        className="h-4 w-4 rounded border-slate-300 accent-[#0d122b]"
                                    />
                                </td>
                                <td className="px-4 py-3 text-center">
                                    <button
                                        type="button"
                                        aria-label="Edit user"
                                        className="rounded px-2 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                                    >
                                        Edit
                                    </button>
                                </td>
                                <td className="px-4 py-3 text-center">
                                    <button
                                        type="button"
                                        aria-label="Delete user"
                                        className="rounded px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>

                            <tr className="divide-x divide-slate-200 hover:bg-slate-50">
                                <td className="px-4 py-3 font-medium text-slate-900">
                                    ppppppp
                                </td>
                                <td className="px-4 py-3 font-mono text-slate-400">—</td>
                                <td className="px-4 py-3 font-mono">08/26/25 3:18</td>
                                <td className="px-4 py-3 font-mono">09/03/25 3:44</td>
                                <td className="px-4 py-3 text-center">
                                    <input
                                        type="checkbox"
                                        defaultChecked
                                        aria-label="Approved"
                                        className="h-4 w-4 rounded border-slate-300 accent-[#0d122b]"
                                    />
                                </td>
                                <td className="px-4 py-3 text-center">
                                    <button
                                        type="button"
                                        aria-label="Edit user"
                                        className="rounded px-2 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                                    >
                                        Edit
                                    </button>
                                </td>
                                <td className="px-4 py-3 text-center">
                                    <button
                                        type="button"
                                        aria-label="Delete user"
                                        className="rounded px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>

                            <tr className="divide-x divide-slate-200 hover:bg-slate-50">
                                <td className="px-4 py-3 font-medium text-slate-900">
                                    eeeeeee
                                </td>
                                <td className="px-4 py-3 font-mono text-slate-400">—</td>
                                <td className="px-4 py-3 font-mono">09/02/25 8:17</td>
                                <td className="px-4 py-3 font-mono">12/12/26 6:40</td>
                                <td className="px-4 py-3 text-center">
                                    <input
                                        type="checkbox"
                                        defaultChecked
                                        aria-label="Approved"
                                        className="h-4 w-4 rounded border-slate-300 accent-[#0d122b]"
                                    />
                                </td>
                                <td className="px-4 py-3 text-center">
                                    <button
                                        type="button"
                                        aria-label="Edit user"
                                        className="rounded px-2 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                                    >
                                        Edit
                                    </button>
                                </td>
                                <td className="px-4 py-3 text-center">
                                    <button
                                        type="button"
                                        aria-label="Delete user"
                                        className="rounded px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

