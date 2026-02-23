import { Clock, CheckCircle2, AlertCircle, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">

            {/* Header Area */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Welcome back, John!</h1>
                <p className="text-gray-500 mt-1">Here's an overview of your projects and recent activity.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Stat 1 */}
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-500">Active Projects</p>
                            <h3 className="text-3xl font-bold text-gray-900 mt-2">2</h3>
                        </div>
                        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                            <Clock className="w-6 h-6" />
                        </div>
                    </div>
                </div>

                {/* Stat 2 */}
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-500">Completed Projects</p>
                            <h3 className="text-3xl font-bold text-gray-900 mt-2">14</h3>
                        </div>
                        <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center text-green-600">
                            <CheckCircle2 className="w-6 h-6" />
                        </div>
                    </div>
                </div>

                {/* Stat 3 */}
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-500">Unpaid Invoices</p>
                            <h3 className="text-3xl font-bold text-gray-900 mt-2">$4,250</h3>
                        </div>
                        <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center text-red-600">
                            <AlertCircle className="w-6 h-6" />
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content: Project Progress */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-bold text-gray-900">Current Project: E-Commerce Redesign</h2>
                            <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
                                In Progress
                            </span>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="font-medium text-gray-700">Overall Progress</span>
                                    <span className="font-bold text-primary">68%</span>
                                </div>
                                <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                                    <div className="bg-primary h-2.5 rounded-full" style={{ width: "68%" }}></div>
                                </div>
                            </div>

                            <div className="space-y-4 pt-4 border-t border-gray-50">
                                <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">Milestones</h3>

                                <div className="flex items-center gap-4">
                                    <div className="w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center text-green-600 shrink-0">
                                        <CheckCircle2 className="w-4 h-4" />
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="text-sm font-semibold text-gray-900">UX Wireframes</h4>
                                        <p className="text-xs text-gray-500">Completed Oct 12, 2026</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0 relative">
                                        <div className="absolute inset-0 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                                        <span className="w-2 h-2 bg-primary rounded-full"></span>
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="text-sm font-semibold text-gray-900">UI Design & Prototyping</h4>
                                        <p className="text-xs text-gray-500">In Progress (Due Oct 25, 2026)</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 opacity-50">
                                    <div className="w-8 h-8 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center shrink-0">
                                        <span className="w-2 h-2 bg-gray-300 rounded-full"></span>
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="text-sm font-semibold text-gray-900">Frontend Development</h4>
                                        <p className="text-xs text-gray-500">Upcoming</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar Widgets */}
                <div className="space-y-6">
                    {/* Recent Invoices Widget */}
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-base font-bold text-gray-900">Recent Invoices</h2>
                            <Link href="/invoices" className="text-primary text-sm font-medium flex items-center hover:underline">
                                View All <ArrowUpRight className="w-4 h-4 ml-1" />
                            </Link>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center justify-between p-3 rounded-xl border border-gray-100 hover:border-primary/20 hover:bg-primary/5 transition-colors cursor-pointer">
                                <div>
                                    <h4 className="text-sm font-semibold text-gray-900">INV-2026-001</h4>
                                    <p className="text-xs text-gray-500">Oct 01, 2026</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-bold text-gray-900">$2,000</p>
                                    <span className="text-[10px] uppercase font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded border border-red-100 tracking-wider">Unpaid</span>
                                </div>
                            </div>

                            <div className="flex items-center justify-between p-3 rounded-xl border border-gray-100">
                                <div>
                                    <h4 className="text-sm font-semibold text-gray-900">INV-2026-002</h4>
                                    <p className="text-xs text-gray-500">Sep 15, 2026</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-bold text-gray-900">$1,500</p>
                                    <span className="text-[10px] uppercase font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded border border-green-100 tracking-wider">Paid</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Recent Activity / Messages */}
                    <div className="bg-[#520380] text-white p-6 rounded-2xl shadow-lg relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-bl-full -mr-8 -mt-8"></div>
                        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-tr-full -ml-8 -mb-8"></div>

                        <h2 className="text-base font-bold mb-4 relative z-10">New Message from Team</h2>
                        <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 relative z-10">
                            <p className="text-sm text-white/90">"Hey John! We just uploaded the latest wireframes for your review. Let us know your thoughts."</p>
                            <div className="mt-4 flex justify-between items-center">
                                <span className="text-xs text-white/60">2 hours ago</span>
                                <Link href="/messages" className="text-xs font-semibold bg-white text-primary px-3 py-1.5 rounded-full hover:bg-gray-50 transition-colors">
                                    Reply
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
