"use client";

import { Bell, Search, Menu } from "lucide-react";

interface HeaderProps {
    onMenuToggle: () => void;
}

export function Header({ onMenuToggle }: HeaderProps) {
    return (
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-gray-100 flex items-center justify-between px-4 sm:px-8 sticky top-0 z-40">
            <div className="flex items-center gap-4 w-full">
                {/* Mobile Menu Toggle Button */}
                <button
                    onClick={onMenuToggle}
                    className="lg:hidden p-2 -ml-2 text-gray-500 hover:text-primary transition-colors hover:bg-primary/5 rounded-xl"
                >
                    <Menu className="w-6 h-6" />
                </button>

                {/* Search Input */}
                <div className="flex items-center bg-gray-50 px-4 py-2.5 rounded-full border border-gray-200 focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary/50 transition-all w-full max-w-sm sm:w-96">
                    <Search className="w-4 h-4 text-gray-400 mr-2" />
                    <input
                        type="text"
                        placeholder="Search projects..."
                        className="bg-transparent border-none outline-none text-sm w-full text-gray-700 placeholder:text-gray-400"
                    />
                </div>
            </div>

            <div className="flex items-center gap-4 sm:gap-6 ml-4">
                <button className="relative p-2 text-gray-500 hover:text-primary transition-colors rounded-full hover:bg-primary/5 hidden sm:block">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                </button>

                <div className="flex items-center gap-3 sm:pl-6 sm:border-l border-gray-200">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-semibold text-gray-900 leading-tight">John Doe Client</p>
                        <p className="text-xs text-gray-500">Acme Corp</p>
                    </div>
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold border border-primary/20 shadow-sm shrink-0">
                        JD
                    </div>
                </div>
            </div>
        </header>
    );
}
