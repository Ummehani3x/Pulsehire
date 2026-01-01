import Link from 'next/link';
import { Logo } from "@/components/ui/logo";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Shield, Users, BrainCircuit } from "lucide-react";

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-slate-50 font-sans selection:bg-indigo-100 selection:text-indigo-900">
            {/* Navigation (Replicated for consistency) */}
            <nav className="fixed w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-200/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <Link href="/">
                        <Logo textClassName="text-xl" />
                    </Link>
                    <div className="hidden md:flex gap-8">
                        <Link href="/#how-it-works" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">How it Works</Link>
                        <Link href="/#pricing" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">Pricing</Link>
                        <Link href="/about" className="text-sm font-medium text-primary transition-colors">About</Link>
                        <Link href="/dashboard" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">Dashboard</Link>
                    </div>
                    <div className="flex gap-4">
                        <Link href="/signin">
                            <Button variant="ghost" className="hidden sm:flex text-slate-600 hover:text-primary">Sign In</Button>
                        </Link>
                        <Link href="/signup">
                            <Button size="sm" className="hidden sm:flex bg-slate-900 hover:bg-slate-800 text-white shadow-none">Get Started</Button>
                        </Link>
                    </div>
                </div>
            </nav>

            <main className="pt-32 pb-20">
                <div className="max-w-3xl mx-auto px-6">
                    {/* Header */}
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-6">
                            Our Mission
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
                            Hiring with <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-emerald-500">Clarity</span>, Not Bias.
                        </h1>
                        <p className="text-lg text-slate-600 leading-relaxed">
                            PulseHire was born from a simple frustration: the resume "black hole". We believe technology should illuminate human potential, not obscure it behind automated filters.
                        </p>
                    </div>

                    {/* Content Sections */}
                    <div className="space-y-12">

                        {/* The Problem */}
                        <section className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
                            <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-3">
                                <Users className="w-6 h-6 text-indigo-500" />
                                The Human Problem
                            </h2>
                            <p className="text-slate-600 leading-relaxed">
                                In today's market, hiring managers are overwhelmed. Great candidates get lost in stacks of PDFs, and "resume optimization" has become a game that rewards keywords over actual capability. We realized that traditional ATS systems were filtering <i>out</i> talent instead of filtering <i>for</i> potential.
                            </p>
                        </section>

                        {/* Our Solution */}
                        <section className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
                            <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-3">
                                <BrainCircuit className="w-6 h-6 text-emerald-500" />
                                Intelligent Assistance
                            </h2>
                            <p className="text-slate-600 leading-relaxed mb-6">
                                PulseHire is not here to replace the hiring manager. We are an <strong>AI-Assistant</strong>. Our engine parses thousand of data points instantly to highlight risks, verify timelines, and surface the core skills that matter—giving humans the data they need to make the final call.
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="flex items-center gap-2 text-sm text-slate-700 font-medium">
                                    <CheckCircle2 className="w-5 h-5 text-emerald-500" /> Human-in-the-loop Design
                                </div>
                                <div className="flex items-center gap-2 text-sm text-slate-700 font-medium">
                                    <CheckCircle2 className="w-5 h-5 text-emerald-500" /> Transparent Risk Scoring
                                </div>
                                <div className="flex items-center gap-2 text-sm text-slate-700 font-medium">
                                    <CheckCircle2 className="w-5 h-5 text-emerald-500" /> Bias-Reduction Algorithms
                                </div>
                                <div className="flex items-center gap-2 text-sm text-slate-700 font-medium">
                                    <CheckCircle2 className="w-5 h-5 text-emerald-500" /> Data Privacy First
                                </div>
                            </div>
                        </section>

                        {/* Ethics */}
                        <section className="bg-indigo-50 p-8 rounded-2xl border border-indigo-100">
                            <h2 className="text-2xl font-bold text-indigo-900 mb-4 flex items-center gap-3">
                                <Shield className="w-6 h-6 text-indigo-600" />
                                Ethical Positioning
                            </h2>
                            <p className="text-indigo-800 leading-relaxed font-medium">
                                We stand firmly against "Black Box" hiring. PulseHire explains <em>why</em> a score was given. We flag risks, but we do not auto-reject. Every candidate deserves to be seen, and our tool ensures that time is spent reviewing the best matches, not just the best keywords.
                            </p>
                        </section>

                    </div>

                    <div className="mt-16 text-center border-t border-slate-200 pt-12">
                        <p className="text-slate-500 mb-6">Ready to modernize your hiring workflow?</p>
                        <Link href="/">
                            <Button className="bg-slate-900 hover:bg-slate-800 text-white shadow-lg px-8 py-6 text-lg rounded-xl">Get Started Today</Button>
                        </Link>
                    </div>

                </div>
            </main>
        </div>
    );
}
