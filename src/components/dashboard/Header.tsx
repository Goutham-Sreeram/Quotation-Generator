"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MobileSidebar } from "@/components/dashboard/MobileSidebar";

export function Header() {
    return (
        <div className="border-b h-16 flex items-center px-4 md:px-8 justify-between bg-white dark:bg-slate-950">
            <div className="flex items-center gap-x-4">
                <MobileSidebar />
                <div className="font-semibold text-lg">Dashboard</div>
            </div>
            <div className="flex items-center gap-x-4">
                <div className="flex items-center gap-x-2">
                    <span className="text-sm text-muted-foreground">User</span>
                    <Avatar>
                        <AvatarImage src="https://github.com/shadcn.png" />
                        <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                </div>
            </div>
        </div>
    );
}
