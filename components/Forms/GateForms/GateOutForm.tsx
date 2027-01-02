"use client";

import { useState } from "react";
import { CheckCircle2, DoorClosed, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    QueueStatus,
    QueueStatusBadge,
    WorkQueueShell,
} from "@/components/workQueue";

interface GateOutRecord {
    id: string;
    truckNumber: string;
    batNum: string;
    container: string;
    dateIn: string;
    usernameIn: string;
    dateOut?: string;
    usernameOut?: string;
    status: QueueStatus;
}

// Sample records from Gate In (matches your screenshots)
const INITIAL_RECORDS: GateOutRecord[] = [
    {
        id: "GO-2041",
        truckNumber: "0850951906",
        batNum: "097",
        container: "CMAU 731482-0",
        dateIn: "13/12/2026 11:34:47",
        usernameIn: "TMOUMENE",
        status: "In progress",
    },
    {
        id: "GO-2042",
        truckNumber: "0923351106",
        batNum: "075",
        container: "MSCU 482910-3",
        dateIn: "13/12/2026 11:33:31",
        usernameIn: "Tmoumene",
        status: "Queued",
    },
    {
        id: "GO-2043",
        truckNumber: "0002951125",
        batNum: "079",
        container: "OOLU 918203-5",
        dateIn: "13/12/2026 11:31:48",
        usernameIn: "TMOUMENE",
        dateOut: "13/12/2026 12:05:10",
        usernameOut: "Admin",
        status: "Completed",
    },
];

export default function GateOutForm() {
    const [records, setRecords] = useState<GateOutRecord[]>(INITIAL_RECORDS);
    const [batSearch, setBatSearch] = useState("");
    const [matchedRecord, setMatchedRecord] = useState<GateOutRecord | null>(null);
    const [searchError, setSearchError] = useState("");

    // 1. Search Gate In record by BAT Number
    const handleSearchBat = (e: React.FormEvent) => {
        e.preventDefault();
        const query = batSearch.trim();
        if (!query) return;

        const found = records.find(
            (item) => item.batNum.toLowerCase() === query.toLowerCase()
        );

        if (found) {
            setMatchedRecord(found);
            setSearchError("");
        } else {
            setMatchedRecord(null);
            setSearchError(`No Gate In record found for BAT Number "${query}".`);
        }
    };

    // 2. Confirm Gate Out and mark record Completed in the queue
    const handleConfirmGateOut = () => {
        if (!matchedRecord) return;

        const now = new Date();
        const formattedOut = `${now.toLocaleDateString("en-GB")} ${now
            .toTimeString()
            .slice(0, 8)}`;

        setRecords((prev) =>
            prev.map((row) =>
                row.id === matchedRecord.id
                    ? {
                        ...row,
                        dateOut: formattedOut,
                        usernameOut: "Admin",
                        status: "Completed",
                    }
                    : row
            )
        );

        setMatchedRecord(null);
        setBatSearch("");
        setSearchError("");
    };

    return (
        <WorkQueueShell
            title="Gate Out"
            code="GATE_OUT"
            description="Search by BAT number to verify Gate In details and clear trucks leaving the terminal."
            icon={<DoorClosed className="size-5 text-muted-foreground" />}
            newButtonLabel="New Gate Out"
            formTitle="Gate Out Verification"
            formDescription="Enter the BAT number to load its Gate In record before confirming exit."
            queueDescription="Active and completed Gate Out transactions"
            records={records}
            headers={[
                "Truck #",
                "BAT Num",
                "Container",
                "Date IN",
                "Username IN",
                "Date OUT",
                "Status",
            ]}
            renderForm={() => (
                <div className="space-y-4">
                    {/* Single BAT Number Search Input */}
                    <form
                        onSubmit={handleSearchBat}
                        className="flex flex-col gap-3 sm:flex-row sm:items-end"
                    >
                        <div className="flex-1 space-y-2">
                            <Label htmlFor="bat-search">BAT Number</Label>
                            <Input
                                id="bat-search"
                                placeholder="Enter BAT number (e.g. 097, 075)"
                                value={batSearch}
                                onChange={(e) => setBatSearch(e.target.value)}
                                required
                            />
                        </div>
                        <Button type="submit" className="sm:w-32">
                            <Search className="mr-2 size-4" />
                            Search
                        </Button>
                    </form>

                    {/* Not Found Message */}
                    {searchError && (
                        <p className="text-sm text-destructive">{searchError}</p>
                    )}

                    {/* Gate In Record Preview Box */}
                    {matchedRecord && (
                        <div className="space-y-4 rounded-lg border bg-muted/40 p-4">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                    Gate In Record Details
                                </span>
                                <QueueStatusBadge status={matchedRecord.status} />
                            </div>

                            <div className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
                                <div>
                                    <span className="block text-xs text-muted-foreground">
                                        Truck #
                                    </span>
                                    <span className="font-mono font-semibold">
                                        {matchedRecord.truckNumber}
                                    </span>
                                </div>
                                <div>
                                    <span className="block text-xs text-muted-foreground">
                                        Container
                                    </span>
                                    <span className="font-mono font-semibold">
                                        {matchedRecord.container}
                                    </span>
                                </div>
                                <div>
                                    <span className="block text-xs text-muted-foreground">
                                        Date IN
                                    </span>
                                    <span className="font-mono text-xs">
                                        {matchedRecord.dateIn}
                                    </span>
                                </div>
                                <div>
                                    <span className="block text-xs text-muted-foreground">
                                        Username IN
                                    </span>
                                    <span className="font-medium">
                                        {matchedRecord.usernameIn}
                                    </span>
                                </div>
                            </div>

                            <div className="flex justify-end pt-1">
                                <Button
                                    type="button"
                                    onClick={handleConfirmGateOut}
                                    className="bg-emerald-700 text-white hover:bg-emerald-800"
                                >
                                    <CheckCircle2 className="mr-2 size-4" />
                                    Confirm Gate Out
                                </Button>
                            </div>
                        </div>
                    )}
                </div>
            )}
            renderRow={(row) => (
                <tr key={row.id} className="transition-colors hover:bg-muted/40">
                    <td className="py-3.5 pr-4 font-mono font-medium">
                        {row.truckNumber}
                    </td>
                    <td className="px-4 py-3.5 font-mono font-semibold">{row.batNum}</td>
                    <td className="px-4 py-3.5 font-mono">{row.container}</td>
                    <td className="px-4 py-3.5 font-mono text-xs text-muted-foreground">
                        {row.dateIn}
                    </td>
                    <td className="px-4 py-3.5">{row.usernameIn}</td>
                    <td className="px-4 py-3.5 font-mono text-xs text-muted-foreground">
                        {row.dateOut ?? "—"}
                    </td>
                    <td className="py-3.5 pl-4">
                        <QueueStatusBadge status={row.status} />
                    </td>
                </tr>
            )}
        />
    );
}
