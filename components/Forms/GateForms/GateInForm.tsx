"use client";

import { useState } from "react";
import { DoorOpen, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    QueueStatus,
    QueueStatusBadge,
    WorkQueueShell,
} from "@/components/workQueue";

interface GateInRecord {
    id: string;
    itv: string;
    container: string;
    batNumber: string;
    truckPlate: string;
    username: string;
    dateTime: string;
    status: QueueStatus;
}

export default function GateInForm() {
    const [records, setRecords] = useState<GateInRecord[]>([]);
    const [itv, setItv] = useState("");
    const [container, setContainer] = useState("");
    const [batNumber, setBatNumber] = useState("");
    const [truckPlate, setTruckPlate] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!itv || !container.trim() || !batNumber.trim()) return;

        const now = new Date();
        const formattedDate = `${now.toISOString().slice(0, 10)} ${now
            .toTimeString()
            .slice(0, 5)}`;

        setRecords([
            {
                id: `GI-${1041 + records.length}`,
                itv,
                container: container.toUpperCase().trim(),
                batNumber: batNumber.toUpperCase().trim(),
                truckPlate: truckPlate.toUpperCase().trim() || "—",
                username: "Admin",
                dateTime: formattedDate,
                status: "In progress",
            },
            ...records,
        ]);

        setContainer("");
        setBatNumber("");
        setTruckPlate("");
    };

    return (
        <WorkQueueShell
            title="Gate In"
            code="GATE_IN"
            description="Assign BAT numbers and track incoming trucks and containers at the gate."
            icon={<DoorOpen className="size-5 text-muted-foreground" />}
            newButtonLabel="New Gate In"
            formTitle="New Gate In Transaction"
            formDescription="Select engine/ITV, enter container number, assign a BAT number, and press Enter."
            queueDescription="Current and past trucks and containers processed at Gate In"
            records={records}
            headers={[
                "ID",
                "Container & Engine",
                "BAT Number",
                "Truck Plate",
                "Username",
                "Date & Time",
                "Status",
            ]}
            renderForm={() => (
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end">
                        <div className="space-y-2 md:col-span-3">
                            <Label>Engine / ITV</Label>
                            <Select value={itv} onValueChange={(v) => setItv(v ?? "")}>
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Select ITV" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="ITV-01">ITV-01</SelectItem>
                                    <SelectItem value="ITV-02">ITV-02</SelectItem>
                                    <SelectItem value="RTG-01">RTG-01</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2 md:col-span-4">
                            <Label htmlFor="container">Container Number</Label>
                            <div className="flex gap-2">
                                <Input
                                    id="container"
                                    placeholder="e.g. MSCU4829103"
                                    value={container}
                                    onChange={(e) => setContainer(e.target.value)}
                                    required
                                />
                                <Button type="button" variant="secondary">
                                    <Search className="size-4" />
                                </Button>
                            </div>
                        </div>

                        <div className="space-y-2 md:col-span-3">
                            <Label htmlFor="bat-number">BAT Number</Label>
                            <Input
                                id="bat-number"
                                placeholder="Enter BAT number"
                                value={batNumber}
                                onChange={(e) => setBatNumber(e.target.value)}
                                required
                            />
                        </div>

                        <div className="space-y-2 md:col-span-2">
                            <Label htmlFor="truck-plate">Truck Plate</Label>
                            <Input
                                id="truck-plate"
                                placeholder="TRK-000"
                                value={truckPlate}
                                onChange={(e) => setTruckPlate(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="flex justify-end pt-2">
                        <Button
                            type="submit"
                            className="bg-emerald-700 text-white hover:bg-emerald-800"
                        >
                            Confirm Gate In
                        </Button>
                    </div>
                </form>
            )}
            renderRow={(row) => (
                <tr key={row.id} className="transition-colors hover:bg-muted/40">
                    <td className="py-3.5 pr-4 font-mono text-xs text-muted-foreground">
                        {row.id}
                    </td>
                    <td className="px-4 py-3.5">
                        <div className="font-mono font-semibold">{row.container}</div>
                        <div className="text-xs text-muted-foreground">{row.itv}</div>
                    </td>
                    <td className="px-4 py-3.5 font-mono font-medium">{row.batNumber}</td>
                    <td className="px-4 py-3.5 font-mono">{row.truckPlate}</td>
                    <td className="px-4 py-3.5">{row.username}</td>
                    <td className="px-4 py-3.5 font-mono text-xs text-muted-foreground">
                        {row.dateTime}
                    </td>
                    <td className="py-3.5 pl-4">
                        <QueueStatusBadge status={row.status} />
                    </td>
                </tr>
            )}
        />
    );
}
