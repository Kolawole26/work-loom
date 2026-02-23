import { Hexagon, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
    return (
        <div className="min-h-screen bg-white flex">
            {/* Left side: Form */}
            <div className="flex-1 flex flex-col justify-center px-8 sm:px-16 lg:px-24">
                <div className="w-full max-w-sm mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">

                    <div className="flex items-center gap-3 mb-12">
                        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary text-white shadow-lg shadow-primary/30">
                            <Hexagon className="w-6 h-6" />
                        </div>
                        <span className="text-2xl font-bold tracking-tight text-gray-900">WorkLoom</span>
                    </div>

                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back</h1>
                    <p className="text-gray-500 mb-8">Enter your credentials to access your projects.</p>

                    <form className="space-y-5" action="/">
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5 cursor-pointer">
                                Email address
                            </label>
                            <input
                                id="email"
                                type="email"
                                defaultValue="client@acmecorp.com"
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all"
                                placeholder="you@example.com"
                                required
                            />
                        </div>

                        <div>
                            <div className="flex items-center justify-between mb-1.5">
                                <label htmlFor="password" className="block text-sm font-medium text-gray-700 cursor-pointer">
                                    Password
                                </label>
                                <a href="#" className="text-sm font-medium text-primary hover:text-primary-700 transition-colors">
                                    Forgot password?
                                </a>
                            </div>
                            <input
                                id="password"
                                type="password"
                                defaultValue="••••••••"
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all"
                                placeholder="••••••••"
                                required
                            />
                        </div>

                        <div className="pt-2">
                            <Link
                                href="/"
                                className="w-full flex items-center justify-center gap-2 bg-primary text-white py-3 px-4 rounded-xl font-medium hover:bg-primary-700 transition-all shadow-lg shadow-primary/20 hover:shadow-primary/30 active:scale-[0.98]"
                            >
                                Sign in to Dashboard
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </form>

                    <p className="mt-8 text-center text-sm text-gray-500">
                        Don't have an account?{" "}
                        <a href="#" className="font-medium text-primary hover:text-primary-700 transition-colors">
                            Contact your agency
                        </a>
                    </p>
                </div>
            </div>

            {/* Right side: Visual (hidden on small screens) */}
            <div className="hidden lg:flex flex-1 bg-primary relative overflow-hidden items-center justify-center p-12">
                {/* Background decorative elements */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-500/20 rounded-full blur-3xl transform -translate-x-1/3 translate-y-1/3"></div>
                <div className="absolute top-1/2 left-1/2 w-full h-full bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] transform -translate-x-1/2 -translate-y-1/2 mix-blend-overlay"></div>

                <div className="relative z-10 w-full max-w-lg text-white">
                    <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-3xl shadow-2xl animate-in fade-in slide-in-from-right-8 duration-1000 delay-150">
                        <h2 className="text-3xl font-bold mb-6">Manage projects with unprecedented clarity.</h2>

                        <div className="space-y-6">
                            <div className="flex gap-4 items-start">
                                <div className="mt-1 w-6 h-6 rounded-full bg-green-400/20 flex items-center justify-center text-green-400 shrink-0">
                                    <CheckCircle2 className="w-4 h-4" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg">Real-time Progress Tracking</h3>
                                    <p className="text-white/70 mt-1 text-sm leading-relaxed">Watch your projects move from conception to completion with interactive milestones.</p>
                                </div>
                            </div>

                            <div className="flex gap-4 items-start">
                                <div className="mt-1 w-6 h-6 rounded-full bg-blue-400/20 flex items-center justify-center text-blue-400 shrink-0">
                                    <CheckCircle2 className="w-4 h-4" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg">Seamless Communication</h3>
                                    <p className="text-white/70 mt-1 text-sm leading-relaxed">Direct line to your agency team. No more lost email threads or miscommunications.</p>
                                </div>
                            </div>

                            <div className="flex gap-4 items-start">
                                <div className="mt-1 w-6 h-6 rounded-full bg-orange-400/20 flex items-center justify-center text-orange-400 shrink-0">
                                    <CheckCircle2 className="w-4 h-4" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg">Centralized Assets</h3>
                                    <p className="text-white/70 mt-1 text-sm leading-relaxed">Invoices, brand guidelines, and deliverables all stored securely in one place.</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-10 pt-8 border-t border-white/10 flex items-center gap-4">
                            <div className="flex -space-x-3">
                                {[1, 2, 3, 4].map((i) => (
                                    <div key={i} className="w-10 h-10 rounded-full border-2 border-[#520380] bg-white/20 backdrop-blur-md"></div>
                                ))}
                            </div>
                            <div className="text-sm">
                                <p className="font-medium text-white">Trusted by 500+ agencies</p>
                                <div className="flex text-yellow-400 text-xs mt-0.5">
                                    ★★★★★ <span className="text-white/60 ml-1">4.9/5</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
