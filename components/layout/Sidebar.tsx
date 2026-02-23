"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Receipt, FolderOpen, MessageSquare, LogOut, Hexagon, X } from "lucide-react";
import { useState } from "react";
import { LogoutConfirmation } from "@/components/ui/LogoutConfirmation";

const navItems = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Invoices", href: "/invoices", icon: Receipt },
    { name: "Files", href: "/files", icon: FolderOpen },
    { name: "Messages", href: "/messages", icon: MessageSquare },
];

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
    const pathname = usePathname();
    const [isLogoutOpen, setIsLogoutOpen] = useState(false);

    return (
        <>
            {/* Mobile Backdrop overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm z-40 lg:hidden transition-opacity"
                    onClick={onClose}
                />
            )}

            {/* Main Sidebar Wrapper */}
            <aside className={`fixed inset-y-0 left-0 w-64 bg-primary text-white flex flex-col shadow-2xl z-50 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${isOpen ? "translate-x-0" : "-translate-x-full"}`}>

                {/* Brand Logo Area */}
                <div className="flex items-center justify-between px-6 h-20 border-b border-white/10">
                    <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-white/20 backdrop-blur-sm shadow-inner shadow-white/10">
                            <Hexagon className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-xl font-bold tracking-wide">WorkLoom</span>
                    </div>

                    {/* Close button for mobile */}
                    <button onClick={onClose} className="lg:hidden p-1.5 rounded-lg hover:bg-white/10 transition-colors">
                        <X className="w-5 h-5 text-white/70" />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href || (pathname?.startsWith(item.href) && item.href !== "/");

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => onClose()} // Close on navigation in mobile
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${isActive
                                        ? "bg-white/15 text-white shadow-sm font-medium backdrop-blur-sm border border-white/5"
                                        : "text-white/70 hover:bg-white/10 hover:text-white"
                                    }`}
                            >
                                <item.icon className={`w-5 h-5 ${isActive ? "text-white drop-shadow-md" : "text-white/70"}`} />
                                <span className={isActive ? "drop-shadow-sm" : ""}>{item.name}</span>
                            </Link>
                        );
                    })}
                </nav>

                {/* Bottom Action */}
                <div className="p-4 border-t border-white/10 bg-white/5">
                    <button
                        onClick={() => setIsLogoutOpen(true)}
                        className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-white/80 hover:bg-red-500/20 hover:text-white transition-all duration-300 group"
                    >
                        <LogOut className="w-5 h-5 text-white/60 group-hover:text-red-400 transition-colors" />
                        <span className="font-medium group-hover:text-red-100">Log out</span>
                    </button>
                </div>
            </aside>

            {/* Render Logout Modal Overlay */}
            {isLogoutOpen && (
                <LogoutConfirmation isOpen={isLogoutOpen} onClose={() => setIsLogoutOpen(false)} />
            )}
        </>
    );
}
