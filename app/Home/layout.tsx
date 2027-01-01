import { AppSidebar } from '@/components/app-sidebar';
import { Separator } from '@/components/ui/separator';
import { ModeToggle } from '@/components/mode-toggle';
import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
} from '@/components/ui/sidebar';

export default function HomeLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <SidebarProvider>
            <AppSidebar />
            <SidebarInset>
                <header className="flex h-14 shrink-0 items-center justify-between gap-2 border-b px-4">
                    <div className="flex items-center gap-2">
                        <SidebarTrigger className=" cursor-pointer -ml-1" />
                        <Separator orientation="vertical" className="mr-2 h-4" />
                        <span className="text-sm font-semibold">
                            Terminal Operating System
                        </span>
                    </div>
                    <ModeToggle />
                </header>

                <main className="flex-1 p-4 md:p-6">{children}</main>

                <footer className="flex justify-between border-t px-4 py-3 text-xs text-muted-foreground">
                    <span>All rights reserved to DP World</span>
                    <span>Produced by: Service IT @ DP World Djen Djen</span>
                </footer>
            </SidebarInset>
        </SidebarProvider>
    );
}
