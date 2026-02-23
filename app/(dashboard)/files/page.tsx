import { FileCode2, FileImage, FileText, MoreVertical, UploadCloud } from "lucide-react";

const files = [
    { name: "Brand_Guidelines_v2.pdf", size: "4.2 MB", type: "pdf", date: "Oct 10, 2026", icon: FileText, color: "text-red-500", bg: "bg-red-50" },
    { name: "Homepage_Wireframes.fig", size: "12.5 MB", type: "figma", date: "Oct 08, 2026", icon: FileImage, color: "text-purple-500", bg: "bg-purple-50" },
    { name: "API_Documentation.md", size: "156 KB", type: "document", date: "Sep 25, 2026", icon: FileCode2, color: "text-blue-500", bg: "bg-blue-50" },
    { name: "Project_Proposal.pdf", size: "2.1 MB", type: "pdf", date: "Sep 01, 2026", icon: FileText, color: "text-red-500", bg: "bg-red-50" },
];

export default function FilesPage() {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Project Files</h1>
                    <p className="text-gray-500 mt-1">Access all your shared project assets and documents.</p>
                </div>
                <button className="flex items-center justify-center gap-2 px-4 py-2 bg-primary text-white rounded-xl hover:bg-primary-700 transition-colors text-sm font-medium shadow-sm">
                    <UploadCloud className="w-4 h-4" />
                    Upload File
                </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {files.map((file, i) => (
                    <div key={i} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all group relative cursor-pointer">
                        <button className="absolute top-4 right-4 p-1.5 text-gray-400 hover:bg-gray-100 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                            <MoreVertical className="w-4 h-4" />
                        </button>

                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${file.bg} ${file.color}`}>
                            <file.icon className="w-6 h-6" />
                        </div>

                        <h3 className="font-semibold text-gray-900 text-sm truncate" title={file.name}>
                            {file.name}
                        </h3>

                        <div className="flex items-center justify-between mt-4 border-t border-gray-50 pt-4">
                            <span className="text-xs font-medium text-gray-500">{file.size}</span>
                            <span className="text-xs text-gray-400">{file.date}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* List View placeholder for larger folders */}
            <h2 className="text-lg font-bold text-gray-900 mt-10 mb-4">Recent Uploads</h2>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden p-8 text-center">
                <div className="w-16 h-16 bg-gray-50 text-gray-300 rounded-full flex items-center justify-center mx-auto mb-4">
                    <UploadCloud className="w-8 h-8" />
                </div>
                <h3 className="text-base font-semibold text-gray-900 mb-1">Drag & Drop files here</h3>
                <p className="text-sm text-gray-500">or click to browse from your computer</p>
            </div>
        </div>
    );
}
