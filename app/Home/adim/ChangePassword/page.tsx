import Link from "next/link";

export default function ChangePasswordPage() {
    return (
        <div className="mx-auto flex max-w-xl flex-col gap-5 text-slate-900">
            {/* Breadcrumb & Title */}
            <div>
                <p className="text-xs text-slate-500">
                    <Link href="/Home" className="hover:underline">
                        Admin
                    </Link>{" "}
                    / <span className="font-medium text-slate-800">CHANGE PASSWORD</span>
                </p>
                <h1 className="mt-1 text-xl font-semibold">Change Password</h1>
            </div>

            {/* Form Card */}
            <div className="rounded-lg border border-slate-200 bg-white p-6">
                <div className="flex flex-col gap-4">

                    {/* Name */}
                    <div className="flex flex-col gap-1.5">
                        <label
                            htmlFor="name"
                            className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
                        >
                            Name
                        </label>
                        <input
                            id="name"
                            type="text"
                            placeholder="Enter name"
                            className="h-10 rounded border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none focus:border-[#0d122b]"
                        />
                    </div>


                    {/* New Password */}
                    <div className="flex flex-col gap-1.5">
                        <label
                            htmlFor="new-password"
                            className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
                        >
                            New Password
                        </label>
                        <input
                            id="new-password"
                            type="password"
                            placeholder="Enter new password"
                            className="h-10 rounded border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none focus:border-[#0d122b]"
                        />
                    </div>

                    {/* Confirm New Password */}
                    <div className="flex flex-col gap-1.5">
                        <label
                            htmlFor="confirm-password"
                            className="text-[11px] font-medium uppercase tracking-wider text-slate-500"
                        >
                            Confirm New Password
                        </label>
                        <input
                            id="confirm-password"
                            type="password"
                            placeholder="Re-enter new password"
                            className="h-10 rounded border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none focus:border-[#0d122b]"
                        />
                    </div>

                    {/* Actions */}
                    <div className="mt-2 flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
                        <Link
                            href="/Home"
                            className="flex h-10 items-center rounded border border-slate-300 px-4 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                        >
                            Cancel
                        </Link>
                        <button
                            type="button"
                            className="h-10 rounded bg-emerald-600 px-5 text-sm font-medium text-white transition hover:bg-[#18214d]"
                        >
                            Update Password
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
