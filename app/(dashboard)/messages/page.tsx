import { Send, MoreHorizontal, Phone, Video, Info, Plus } from "lucide-react";

export default function MessagesPage() {
    return (
        <div className="h-[calc(100vh-8rem)] animate-in fade-in slide-in-from-bottom-4 duration-500 flex flex-col pt-2 pb-6">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-1">

                {/* Chat Sidebar */}
                <div className="w-80 border-r border-gray-100 flex flex-col bg-gray-50/50 hidden md:flex">
                    <div className="p-4 border-b border-gray-100 bg-white">
                        <h2 className="text-lg font-bold text-gray-900">Messages</h2>
                    </div>
                    <div className="flex-1 overflow-y-auto p-3 space-y-2">
                        {/* Active Chat Item */}
                        <div className="flex items-center gap-3 p-3 rounded-xl bg-white border border-primary/20 shadow-sm cursor-pointer relative overflow-hidden">
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary"></div>
                            <div className="relative">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-purple-400 flex items-center justify-center text-white font-bold text-sm">
                                    TW
                                </div>
                                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                            </div>
                            <div className="flex-1 overflow-hidden">
                                <div className="flex justify-between items-baseline mb-1">
                                    <h4 className="text-sm font-semibold text-gray-900 truncate">Team WorkLoom</h4>
                                    <span className="text-xs text-gray-400 font-medium">10:42 AM</span>
                                </div>
                                <p className="text-xs text-gray-500 truncate">I'll send the updated mockups shortly.</p>
                            </div>
                        </div>

                        {/* Inactive Chat Item */}
                        <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-white border border-transparent hover:border-gray-100 cursor-pointer transition-colors">
                            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm">
                                AS
                            </div>
                            <div className="flex-1 overflow-hidden">
                                <div className="flex justify-between items-baseline mb-1">
                                    <h4 className="text-sm font-medium text-gray-900 truncate">Alice Smith (PM)</h4>
                                    <span className="text-xs text-gray-400">Yesterday</span>
                                </div>
                                <p className="text-xs text-gray-500 truncate">Can we schedule a call for Friday?</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Chat Area */}
                <div className="flex-1 flex flex-col bg-white">
                    {/* Chat Header */}
                    <div className="h-16 px-6 border-b border-gray-100 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-purple-400 flex items-center justify-center text-white font-bold text-sm">
                                TW
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-sm">Team WorkLoom</h3>
                                <p className="text-xs text-green-500 font-medium">Online</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <button className="p-2 text-gray-400 hover:text-primary hover:bg-primary/5 rounded-xl transition-colors hidden sm:block"><Phone className="w-5 h-5" /></button>
                            <button className="p-2 text-gray-400 hover:text-primary hover:bg-primary/5 rounded-xl transition-colors hidden sm:block"><Video className="w-5 h-5" /></button>
                            <div className="w-px h-6 bg-gray-200 mx-1 hidden sm:block"></div>
                            <button className="p-2 text-gray-400 hover:text-primary hover:bg-primary/5 rounded-xl transition-colors"><Info className="w-5 h-5" /></button>
                        </div>
                    </div>

                    {/* Chat Messages */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50/30">
                        <div className="flex justify-center">
                            <span className="px-3 py-1 bg-gray-100 text-gray-500 rounded-full text-xs font-medium">Today</span>
                        </div>

                        {/* Incoming Message */}
                        <div className="flex gap-4 max-w-2xl">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-purple-400 flex-shrink-0 mt-1"></div>
                            <div>
                                <div className="bg-white p-4 rounded-2xl rounded-tl-sm shadow-sm border border-gray-100 text-sm text-gray-700">
                                    <p>Hi John! Just wanted to update you on the progress. We've completed the responsive design phase.</p>
                                </div>
                                <span className="text-xs text-gray-400 mt-1.5 ml-1 block">10:30 AM</span>
                            </div>
                        </div>

                        {/* Outgoing Message */}
                        <div className="flex gap-4 max-w-2xl ml-auto flex-row-reverse">
                            <div className="w-8 h-8 rounded-full bg-[#520380]/10 flex items-center justify-center text-primary font-bold text-xs flex-shrink-0 mt-1 border border-primary/20">JD</div>
                            <div className="flex flex-col items-end">
                                <div className="bg-[#520380] text-white p-4 rounded-2xl rounded-tr-sm shadow-sm text-sm">
                                    <p>That's great news! Can I see the mockups for the dashboard?</p>
                                </div>
                                <span className="text-xs text-gray-400 mt-1.5 mr-1 block">10:35 AM</span>
                            </div>
                        </div>

                        {/* Incoming Message sequence */}
                        <div className="flex gap-4 max-w-2xl">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-purple-400 flex-shrink-0 mt-1"></div>
                            <div>
                                <div className="bg-white p-4 rounded-2xl rounded-tl-sm shadow-sm border border-gray-100 text-sm text-gray-700">
                                    <p>Absolutely. I'll send the updated mockups shortly.</p>
                                </div>
                                <span className="text-xs text-gray-400 mt-1.5 ml-1 block">10:42 AM</span>
                            </div>
                        </div>
                    </div>

                    {/* Chat Input */}
                    <div className="p-4 bg-white border-t border-gray-100">
                        <div className="flex items-end gap-2 bg-gray-50 p-2 rounded-2xl border border-gray-200 focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary/50 transition-all">
                            <button className="p-2 text-gray-400 hover:text-gray-600 rounded-xl transition-colors">
                                <Plus className="w-5 h-5" />
                            </button>
                            <textarea
                                rows={1}
                                placeholder="Type your message..."
                                className="flex-1 bg-transparent border-none outline-none text-sm resize-none py-2.5 max-h-32 text-gray-700"
                            />
                            <button className="p-2.5 bg-primary text-white rounded-xl hover:bg-primary-700 transition-colors shadow-sm self-end">
                                <Send className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
