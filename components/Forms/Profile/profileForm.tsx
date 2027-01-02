"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Camera, Lock } from "lucide-react";
import { useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger, } from "@/components/ui/dropdown-menu";

const ALL_YARD_PERMISSIONS = [
    { id: "stack-containers", label: "Stack Containers", group: "Operations" },
    { id: "moves", label: "Moves", group: "Operations" },
    { id: "house-keeping", label: "House Keeping", group: "Operations" },
    { id: "move-to-visit", label: "Move to Visit", group: "Operations" },
    { id: "visits", label: "Visits", group: "Operations" },
    { id: "return-yard", label: "Return (CI-To Yard)", group: "Operations" },
    { id: "lift-on", label: "Lift On", group: "Operations" },
    { id: "lift-on-rx", label: "Lift On RX", group: "Operations" },
    { id: "lift-off-full", label: "Lift Off Full", group: "Operations" },
    { id: "lift-off-empty", label: "Lift Off Empty", group: "Operations" },
    { id: "containers-ssr", label: "Containers SSR", group: "Operations" },
    { id: "containers-flota", label: "Containers Flota", group: "Operations" },
    { id: "gate-in", label: "Gate In", group: "Gate" },
    { id: "gate-out", label: "Gate Out", group: "Gate" },
    { id: "containers", label: "Containers", group: "Clients" },
    { id: "reports", label: "Reports", group: "Clients" },
];

export default function ProfilePageForm() {
    const [avatarPreview, setAvatarPreview] = useState("/dp-world-logo.png");
    const [fullName, setfullName] = useState("Mekircha Karim");
    const [username, setUsername] = useState("Admin");
    const [email, setEmail] = useState("admin@dpworld-djendjen.com");
    const [phone, setPhone] = useState("+213 000 00 00 00");
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const fileInputRef = useRef<HTMLInputElement>(null);
    const ASSIGNED_PERMISSIONS = ["gate-in", "gate-out", "visits"];

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setAvatarPreview(URL.createObjectURL(file));
        }
    };

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        if (newPassword && newPassword !== confirmPassword) {
            alert("New passwords do not match.");
            return;
        }
        alert("Profile updated!");
    };

    return (
        <div className="space-y-6">
            <div className="space-y-3 text-center">
                <h1 className="text-2xl font-bold">Account information</h1>
                <p>Update your personal details and security settings.</p>
            </div>
            <form onSubmit={handleSave}>
                <Card className="max-w-3xl mx-auto">
                    <CardHeader>
                        <CardTitle className="font-bold">Operator Profile</CardTitle>
                        <CardDescription>
                            Fields marked with a lock icon can only be modified by the administrator.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex flex-col items-center gap-4 sm:flex-row ">
                            <Avatar className="size-20 border bg-zinc-100 dark:bg-zinc-200">
                                <AvatarImage src={avatarPreview} alt={username} className="object-contain" />
                                <AvatarFallback className="text-lg">AD</AvatarFallback>
                            </Avatar>
                            <div className="space-y-2">
                                <Label className="text-sm font-bold ">Profile Picture</Label>
                                <div className="flex items-center gap-2">
                                    <Button
                                        type="button"
                                        className="cursor-pointer"
                                        onClick={() => fileInputRef.current?.click()}
                                    >
                                        <Camera className="mr-2 size-4" />
                                        Change Photo
                                    </Button>
                                    <Input
                                        ref={fileInputRef}
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageChange}
                                        className="hidden"
                                    />
                                </div>
                            </div>
                        </div>

                        <Separator />

                        <div className="space-y-4">
                            <h3 className="text-sm font-semibold">Personal Information</h3>
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="FullName">Full Name</Label>
                                    <Input
                                        id="fullName"
                                        type="text"
                                        value={fullName}
                                        onChange={(e) => setfullName(e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="username">Username</Label>
                                    <Input
                                        id="username"
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="PhoneNumber">Phone Number</Label>
                                    <Input
                                        id="PhoneNumber"
                                        type="tel"
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>

                        <Separator />
                        
                        <div className="space-y-4">
                            <h3 className="text-sm font-semibold">Change Password</h3>
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                                <div className="space-y-2">
                                    <Label htmlFor="Current Password">Current Password</Label>
                                    <Input
                                        id="currentPassword"
                                        type="password"
                                        placeholder="Enter current password"
                                        value={currentPassword}
                                        onChange={(e) => setCurrentPassword(e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="new-password">New Password</Label>
                                    <Input
                                        id="new-password"
                                        type="password"
                                        placeholder="Enter New Password"
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="confirm-password">Confirm Password</Label>
                                    <Input
                                        id="confirm-password"
                                        type="password"
                                        placeholder="Confirm New Password"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>
                        
                        <Separator />
                        
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <h3 className="text-sm font-semibold">Terminal Assignment (Read Only)</h3>
                                <span className="flex items-center gap-1 text-xs">
                                    <Lock className="size-5" /> Maneged By The Administrator Only
                                </span>
                            </div>
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="matricule" className="text-muted-foreground">
                                        Employee ID
                                    </Label>
                                    <Input
                                        id="matricule"
                                        disabled
                                        value="DPW-DJ-0001"
                                        className="bg-muted/50"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-muted-foreground">Role & Assigned Duties</Label>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger
                                            render={
                                                <Button
                                                    type="button"
                                                    variant="outline"
                                                    className="w-full justify-between bg-muted/50 font-normal text-foreground hover:bg-muted/70"
                                                />
                                            }
                                        >
                                            <span className="truncate">
                                                Gate In Pointer ({ASSIGNED_PERMISSIONS.length} permissions)
                                            </span>
                                            <ChevronDown className="ml-2 size-4 shrink-0 text-muted-foreground" />
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="start" className="max-h-72 w-72 overflow-y-auto">
                                            <DropdownMenuGroup>
                                                <DropdownMenuLabel className="flex items-center justify-between text-xs text-muted-foreground">
                                                    <span>Assigned Yard Duties</span>
                                                    <span className="flex items-center gap-1">
                                                        <Lock className="size-3" /> Read-only
                                                    </span>
                                                </DropdownMenuLabel>
                                            </DropdownMenuGroup>
                                            <DropdownMenuSeparator />
                                            <div className="space-y-1 p-1">
                                                {ALL_YARD_PERMISSIONS.map((perm) => {
                                                    const isAllowed = ASSIGNED_PERMISSIONS.includes(perm.id);
                                                    return (
                                                        <div
                                                            key={perm.id}
                                                            className={`flex items-center justify-between rounded-sm px-2 py-1.5 text-xs ${isAllowed
                                                                ? "bg-primary/10 font-medium text-foreground"
                                                                : "text-muted-foreground/50"
                                                                }`}
                                                        >
                                                            <span>{perm.label}</span>
                                                            {isAllowed ? (
                                                                <Check className="size-3.5 text-emerald-500" />
                                                            ) : (
                                                                <span className="text-[10px]">—</span>
                                                            )}
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </div>
                                <div className="space-y-2">
                                    <Label>Default Equipment (Engin)</Label>
                                    <Input
                                        id="engin"
                                        type="text"
                                        disabled
                                        value="ITV-01"
                                        className="bg-muted/50"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="shift" className="text-muted-foreground">
                                        Department & Shift
                                    </Label>
                                    <Input
                                        id="shift"
                                        disabled
                                        value="Yard Operations — Shift A"
                                        className="bg-muted/50"
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="flex justify-end gap-3 pt-2">
                            <Button type="button" className="hover:bg-red-400 cursor-pointer hover:text-white">Cancel</Button>
                            <Button type="submit" className="hover:bg-green-600 cursor-pointer hover:text-white">Save Changes</Button>
                        </div>
                    </CardContent>
                </Card>
            </form>
        </div>
    )
}