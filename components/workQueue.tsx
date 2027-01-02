"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

export type QueueStatus = "In progress" | "Queued" | "Completed";

/* Reusable Status Pill for any operation table */
export function QueueStatusBadge({ status }: { status: QueueStatus }) {
    const styles =
        status === "In progress"
            ? {
                pill: "bg-sky-500/15 text-sky-600 dark:text-sky-400",
                dot: "bg-sky-500",
            }
            : status === "Queued"
                ? {
                    pill: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
                    dot: "bg-amber-500",
                }
                : {
                    pill: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
                    dot: "bg-emerald-500",
                };

    return (
        <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${styles.pill}`}
        >
            <span className={`size-1.5 rounded-full ${styles.dot}`} />
            {status}
        </span>
    );
}

interface WorkQueueShellProps<T extends { status: QueueStatus }> {
    title: string;
    code: string;
    description: string;
    icon: React.ReactNode;
    newButtonLabel: string;
    formTitle: string;
    formDescription: string;
    queueDescription: string;
    records: T[];
    headers: string[];
    renderRow: (record: T) => React.ReactNode;
    renderForm: (closeForm: () => void) => React.ReactNode;
}

export function WorkQueueShell<T extends { status: QueueStatus }>({
    title,
    code,
    description,
    icon,
    newButtonLabel,
    formTitle,
    formDescription,
    queueDescription,
    records,
    headers,
    renderRow,
    renderForm,
}: WorkQueueShellProps<T>) {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [activeTab, setActiveTab] = useState<"All" | QueueStatus>("All");

    const filteredRecords =
        activeTab === "All"
            ? records
            : records.filter((item) => item.status === activeTab);

    const counts = {
        All: records.length,
        "In progress": records.filter((r) => r.status === "In progress").length,
        Queued: records.filter((r) => r.status === "Queued").length,
        Completed: records.filter((r) => r.status === "Completed").length,
    };

    return (
        <div className="space-y-6">
            {/* 1. Shared Page Header + Toggle Button */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border bg-background">
                        {icon}
                    </div>
                    <div>
                        <div className="flex items-center gap-2">
                            <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
                            <Badge variant="secondary" className="font-mono text-[10px]">
                                {code}
                            </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{description}</p>
                    </div>
                </div>

                <Button
                    type="button"
                    onClick={() => setIsFormOpen(!isFormOpen)}
                    className="bg-emerald-700 text-white hover:bg-emerald-800"
                >
                    {isFormOpen ? (
                        <>
                            <X className="mr-2 size-4" /> Close form
                        </>
                    ) : (
                        <>
                            <Plus className="mr-2 size-4" /> {newButtonLabel}
                        </>
                    )}
                </Button>
            </div>

            {/* 2. Expandable Form Card */}
            {isFormOpen && (
                <Card>
                    <CardHeader>
                        <CardTitle className="text-base">{formTitle}</CardTitle>
                        <CardDescription>{formDescription}</CardDescription>
                    </CardHeader>
                    <CardContent>{renderForm(() => setIsFormOpen(false))}</CardContent>
                </Card>
            )}

            {/* 3. Shared Work Queue Card */}
            <Card>
                <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle className="text-base">Work queue</CardTitle>
                            <CardDescription>{queueDescription}</CardDescription>
                        </div>
                        <Badge variant="secondary">{records.length} records</Badge>
                    </div>

                    {/* Filter Tabs */}
                    <div className="flex flex-wrap gap-4 border-b pt-4 text-sm">
                        {(["All", "In progress", "Queued", "Completed"] as const).map(
                            (tab) => (
                                <button
                                    key={tab}
                                    type="button"
                                    onClick={() => setActiveTab(tab)}
                                    className={`border-b-2 pb-2 font-medium transition-colors ${activeTab === tab
                                            ? "border-foreground text-foreground"
                                            : "border-transparent text-muted-foreground hover:text-foreground"
                                        }`}
                                >
                                    {tab} ({counts[tab]})
                                </button>
                            )
                        )}
                    </div>
                </CardHeader>

                <CardContent>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead>
                                <tr className="border-b text-xs font-medium text-muted-foreground">
                                    {headers.map((header) => (
                                        <th key={header} className="px-4 py-3 first:pl-0 last:pr-0">
                                            {header}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {filteredRecords.map((row) => renderRow(row))}

                                {filteredRecords.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={headers.length}
                                            className="py-8 text-center text-sm text-muted-foreground"
                                        >
                                            No records found for this filter.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
