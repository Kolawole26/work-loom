import { Download, FileText, Filter, Plus } from "lucide-react";

const invoices = [
    { id: "INV-2026-001", project: "E-Commerce Redesign", date: "Oct 01, 2026", amount: "$2,000", status: "Unpaid" },
    { id: "INV-2026-002", project: "Mobile App MVP", date: "Sep 15, 2026", amount: "$1,500", status: "Paid" },
    { id: "INV-2026-003", project: "Brand Identity", date: "Aug 20, 2026", amount: "$3,200", status: "Paid" },
    { id: "INV-2026-004", project: "SEO Optimization", date: "Aug 05, 2026", amount: "$800", status: "Paid" },
];

export default function InvoicesPage() {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Invoices</h1>
                    <p className="text-gray-500 mt-1">Manage your billing and payments.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors text-sm font-medium shadow-sm">
                        <Filter className="w-4 h-4" />
                        Filter
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl hover:bg-primary-700 transition-colors text-sm font-medium shadow-sm">
                        <Plus className="w-4 h-4" />
                        Pay Outstanding
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 text-sm">
                                <th className="px-6 py-4 font-semibold">Invoice ID</th>
                                <th className="px-6 py-4 font-semibold">Project</th>
                                <th className="px-6 py-4 font-semibold">Date</th>
                                <th className="px-6 py-4 font-semibold">Amount</th>
                                <th className="px-6 py-4 font-semibold">Status</th>
                                <th className="px-6 py-4 font-semibold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {invoices.map((invoice, i) => (
                                <tr key={invoice.id} className="hover:bg-gray-50/50 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-500 group-hover:bg-white transition-colors">
                                                <FileText className="w-5 h-5" />
                                            </div>
                                            <span className="font-semibold text-gray-900">{invoice.id}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">{invoice.project}</td>
                                    <td className="px-6 py-4 text-gray-500 text-sm">{invoice.date}</td>
                                    <td className="px-6 py-4 font-semibold text-gray-900">{invoice.amount}</td>
                                    <td className="px-6 py-4">
                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase ${invoice.status === "Paid"
                                                    ? "bg-green-50 text-green-700 border border-green-200"
                                                    : "bg-red-50 text-red-700 border border-red-200"
                                                }`}
                                        >
                                            {invoice.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="p-2 text-gray-400 hover:text-primary hover:bg-primary/5 rounded-lg transition-colors">
                                            <Download className="w-5 h-5" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
