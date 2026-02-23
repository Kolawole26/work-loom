"use client";

import { LogOut, X } from "lucide-react";
import { useRouter } from "next/navigation";

interface LogoutConfirmationProps {
    isOpen: boolean;
    onClose: () => void;
}

export function LogoutConfirmation({ isOpen, onClose }: LogoutConfirmationProps) {
    const router = useRouter();

    if (!isOpen) return null;

    const handleLogout = () => {
        // In a real app, clear auth tokens here
        router.push("/login");
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm transition-opacity animate-in fade-in"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="relative w-full max-w-sm bg-white rounded-2xl shadow-xl overflow-hidden animate-in zoom-in-95 duration-200">
                <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                        <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-red-600">
                            <LogOut className="w-5 h-5" />
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-2">Log out of WorkLoom?</h3>
                    <p className="text-gray-500 text-sm mb-6">
                        You will be returned to the login screen. You'll need to enter your credentials again to access your projects.
                    </p>

                    <div className="flex gap-3">
                        <button
                            onClick={onClose}
                            className="flex-1 px-4 py-2.5 bg-white border border-gray-200 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleLogout}
                            className="flex-1 px-4 py-2.5 bg-red-600 text-white font-medium rounded-xl hover:bg-red-700 transition-colors shadow-sm shadow-red-600/20"
                        >
                            Log out
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
