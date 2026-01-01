"use client";

import { useState, useRef } from "react";
import Link from 'next/link';
import { Logo } from "@/components/ui/logo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle2, AlertTriangle, ShieldAlert, ArrowRight, Zap, Target, Search, Upload, FileText, Check, LayoutDashboard } from "lucide-react";

export default function Home() {
    const [result, setResult] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
    const fileInputRef = useRef<HTMLInputElement>(null);

    const runDemo = async (type: string) => {
        setLoading(true);
        setResult(null);
        setUploadStatus('idle');
        document.getElementById('demo-section')?.scrollIntoView({ behavior: 'smooth' });

        try {
            const response = await fetch("http://localhost:5000/api/analyze", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    type,
                    role: "Frontend Engineer",
                }),
            });
            const data = await response.json();
            setResult(data.data[0]);
        } catch (err) {
            console.error(err);
            setResult({ error: "Backend connection failed." });
        } finally {
            setLoading(false);
        }
    };

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files?.length) return;

        const file = e.target.files[0];
        const formData = new FormData();
        formData.append('resumes', file);
        formData.append('role', 'Frontend Engineer'); // Default for now

        setLoading(true);
        setUploadStatus('uploading');
        setResult(null);
        document.getElementById('demo-section')?.scrollIntoView({ behavior: 'smooth' });

        try {
            const response = await fetch("http://localhost:5000/api/analyze", {
                method: "POST",
                body: formData,
            });
            const data = await response.json();
            if (data.success && data.data.length > 0) {
                setResult(data.data[0]);
                setUploadStatus('success');
            } else {
                setUploadStatus('error');
            }
        } catch (err) {
            setUploadStatus('error');
        } finally {
            setLoading(false);
        }
    };

    const renderHighlightedResume = (text: string, highlights: any[]) => {
        if (!text) return <p className="text-gray-400 italic">No resume text available.</p>;
        if (!highlights || highlights.length === 0) return <div className="whitespace-pre-wrap font-mono text-xs sm:text-sm text-slate-600 leading-relaxed">{text}</div>;

        let parts = [];
        let lastIndex = 0;
        const sortedHighlights = [...highlights].sort((a, b) => text.indexOf(a.text) - text.indexOf(b.text));

        sortedHighlights.forEach((highlight, i) => {
            const index = text.indexOf(highlight.text, lastIndex);
            if (index !== -1) {
                parts.push(text.substring(lastIndex, index));
                parts.push(
                    <span
                        key={i}
                        className={`font-semibold border-b-2 cursor-help relative group transition-colors duration-200 ${highlight.type === 'critical_risk' ? 'bg-red-50 border-red-200 text-red-600' : 'bg-amber-50 border-amber-200 text-amber-700'}`}
                    >
                        {highlight.text}
                        <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-56 p-2.5 bg-slate-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20 shadow-xl font-medium">
                            {highlight.reason}
                            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-900 rotate-45"></div>
                        </span>
                    </span>
                );
                lastIndex = index + highlight.text.length;
            }
        });
        parts.push(text.substring(lastIndex));
        return <div className="whitespace-pre-wrap font-mono text-xs sm:text-sm text-slate-600 leading-relaxed">{parts}</div>;
    };

    return (
        <div className="min-h-screen bg-slate-50 font-sans selection:bg-primary/20 selection:text-primary">

            {/* Navigation */}
            <nav className="fixed w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-200/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <Logo textClassName="text-xl" />
                    <div className="hidden md:flex gap-8">
                        <a href="#how-it-works" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">How it Works</a>
                        <a href="#pricing" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">Pricing</a>
                        <Link href="/about" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">About</Link>
                        <Link href="/dashboard" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors flex items-center gap-1">
                            <LayoutDashboard className="w-4 h-4" /> Dashboard
                        </Link>
                    </div>
                    <div className="flex gap-4">
                        <Link href="/signin">
                            <Button variant="ghost" className="hidden sm:flex text-slate-600 hover:text-primary">Sign In</Button>
                        </Link>
                        <Link href="/signup">
                            <Button size="sm" className="hidden sm:flex bg-slate-900 hover:bg-slate-800 text-white shadow-none">
                                Get Started
                            </Button>
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative pt-32 pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-500 to-emerald-500 text-center" id="upload-section">
                {/* Background Pattern or Overlay could go here if needed, keeping it clean for now */}
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-xs font-bold uppercase tracking-wider mb-8 animate-fade-in backdrop-blur-sm">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                        </span>
                        v2.0 Now Available
                    </div>

                    <h1 className="text-5xl md:text-6xl font-bold text-white tracking-tight mb-6 animate-slide-up drop-shadow-sm">
                        Screen Resumes with <br />
                        <span className="text-emerald-300">AI Precision</span>
                    </h1>

                    <p className="max-w-2xl mx-auto text-lg text-indigo-50 mb-10 leading-relaxed animate-slide-up font-medium" style={{ animationDelay: '100ms' }}>
                        Spot top talent instantly. Detect AI-generated resumes. Detailed risk analysis. <br className="hidden sm:block" /> All without reading a single PDF manually.
                    </p>

                    {/* Upload Zone */}
                    <div className="max-w-xl mx-auto animate-slide-up shadow-2xl rounded-2xl" style={{ animationDelay: '200ms' }}>
                        <div
                            className="border-2 border-dashed border-indigo-200/50 rounded-2xl bg-white/95 backdrop-blur-sm p-8 hover:bg-white transition-all cursor-pointer group relative overflow-hidden"
                            onClick={() => fileInputRef.current?.click()}
                        >
                            <input
                                type="file"
                                ref={fileInputRef}
                                className="hidden"
                                accept=".pdf,.docx,.txt"
                                onChange={handleFileUpload}
                            />
                            <div className="flex flex-col items-center justify-center gap-4 relative z-10">
                                <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <Upload className="w-8 h-8 text-indigo-600" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900">Upload Resume to Analyze</h3>
                                    <p className="text-slate-600 text-sm mt-1">Drag & drop or click to browse (PDF, DOCX)</p>
                                </div>
                                <Button className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-md group-hover:shadow-lg transition-all border-none">Select File</Button>
                            </div>
                        </div>
                        <div className="mt-4 flex justify-center gap-6 text-xs text-indigo-100 font-medium opacity-90">
                            <span className="flex items-center gap-1"><Check className="w-3 h-3 text-emerald-300" /> AES-256 Encryption</span>
                            <span className="flex items-center gap-1"><Check className="w-3 h-3 text-emerald-300" /> GDPR Compliant</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section id="how-it-works" className="py-20 bg-white border-y border-slate-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-slate-900">How PulseHire Works</h2>
                        <p className="text-slate-500 mt-2 max-w-2xl mx-auto">Three simple steps to streamline your hiring process and eliminate bias.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
                        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -z-10 hidden md:block -translate-y-1/2"></div>

                        {[
                            { icon: Upload, title: "1. Upload", desc: "Drag & drop candidate resumes. We support PDF, DOCX, and Text." },
                            { icon: Zap, title: "2. AI Scan", desc: "Our engine analyzes skills, experience, and timeline patterns in milliseconds." },
                            { icon: Target, title: "3. Decision", desc: "Get an instant HIRE/REJECT score with detailed risk explanations." }
                        ].map((step, i) => (
                            <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm text-center relative">
                                <div className="w-12 h-12 bg-slate-900 text-white rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-slate-900/20 text-lg font-bold">
                                    {i + 1}
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 mb-2">{step.title}</h3>
                                <p className="text-slate-500 text-sm leading-relaxed">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Demo / Results Section */}
            <section id="demo-section" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-slate-50">
                <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-900">Interactive Preview</h2>
                        <p className="text-slate-500 mt-2">See results below from your upload or try a demo profile.</p>
                    </div>

                    <div className="flex bg-white p-1.5 rounded-xl border border-slate-200 shadow-sm">
                        <button onClick={() => runDemo("demo_strong")} className="px-4 py-2 text-sm font-semibold rounded-lg text-emerald-700 bg-emerald-50 hover:bg-emerald-100 transition-colors mr-1">
                            Strong
                        </button>
                        <button onClick={() => runDemo("demo_weak")} className="px-4 py-2 text-sm font-semibold rounded-lg text-amber-700 hover:bg-amber-50 transition-colors mr-1">
                            Weak
                        </button>
                        <button onClick={() => runDemo("demo_fake")} className="px-4 py-2 text-sm font-semibold rounded-lg text-rose-700 hover:bg-rose-50 transition-colors">
                            Fake
                        </button>
                    </div>
                </div>

                {/* Results Area (Same as previous, enhanced logic handled by result state) */}
                <div className="bg-white rounded-2xl shadow-xl border border-slate-200 min-h-[600px] overflow-hidden flex flex-col md:flex-row relative">

                    {loading && (
                        <div className="absolute inset-0 z-20 bg-white/90 backdrop-blur-sm flex items-center justify-center flex-col">
                            <div className="w-16 h-16 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin mb-4"></div>
                            <p className="text-indigo-600 font-medium animate-pulse text-lg">Analyzing Resume Patterns...</p>
                            <p className="text-slate-400 text-sm mt-2">Checking for AI generation • Verifying timelines</p>
                        </div>
                    )}

                    {!result && !loading && (
                        <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
                            <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-6 border border-slate-200">
                                <Search className="w-10 h-10 text-slate-300" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900">Waiting for Candidate</h3>
                            <p className="text-slate-500 max-w-sm mt-2">Upload a file above or select a demo scenario to see the intelligence engine in action.</p>
                        </div>
                    )}

                    {result && (
                        <>
                            {/* Left Panel: Resume Viewer */}
                            <div className="w-full md:w-1/2 border-r border-slate-200 bg-slate-50 flex flex-col h-[600px]">
                                <div className="px-6 py-4 border-b border-slate-200 bg-white sticky top-0 z-10 flex justify-between items-center">
                                    <div className="flex items-center gap-2">
                                        <span className="bg-slate-100 p-1.5 rounded text-slate-500"><FileText className="w-4 h-4" /></span>
                                        <span className="font-semibold text-slate-700 text-sm">Resume Preview</span>
                                    </div>
                                    {result.isFake && <Badge variant="destructive" className="bg-rose-100 text-rose-700 border-rose-200 shadow-none">AI DETECTED</Badge>}
                                </div>
                                <div className="p-6 overflow-y-auto flex-1 relative">
                                    {result.isFake && (
                                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
                                            <span className="text-9xl font-black text-rose-500/5 transform -rotate-12 select-none">FAKE</span>
                                        </div>
                                    )}
                                    <div className="relative z-10 bg-white shadow-sm border border-slate-200 p-8 min-h-full rounded-lg text-sm">
                                        {renderHighlightedResume(result.rawResumeText, result.highlights)}
                                    </div>
                                </div>
                            </div>

                            {/* Right Panel: Analysis */}
                            <div className="w-full md:w-1/2 bg-white flex flex-col h-[600px] overflow-y-auto">
                                <div className="p-8 space-y-8">
                                    {/* Header */}
                                    <div>
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h2 className="text-2xl font-bold text-slate-900">{result.name}</h2>
                                                <p className="text-slate-500 font-medium">{result.role}</p>
                                            </div>
                                            <div className="text-right">
                                                <div className={`text-5xl font-black tracking-tighter mb-1 ${result.score > 80 ? 'text-emerald-600' : result.score < 50 ? 'text-rose-600' : 'text-amber-500'}`}>
                                                    {result.score}
                                                </div>
                                                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Match Score</div>
                                            </div>
                                        </div>

                                        <div className="flex gap-2 mt-4">
                                            <Badge className={`px-3 py-1 text-sm ${result.recommendation === 'HIRE' ? 'bg-emerald-100 text-emerald-800' : result.recommendation === 'REJECT' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'} border-transparent`}>
                                                {result.recommendation}
                                            </Badge>
                                            <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold border border-slate-200">
                                                {result.experienceLevel || 'Mid-Level'}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Summary */}
                                    <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-xl">
                                        <h4 className="text-indigo-900 font-bold text-sm mb-1 flex items-center gap-2">
                                            <Zap className="w-4 h-4" /> AI Summary
                                        </h4>
                                        <p className="text-indigo-800 text-sm leading-relaxed">
                                            {result.summary}
                                        </p>
                                    </div>

                                    {/* Skills */}
                                    <div>
                                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Top Skills</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {result.topSkills.map((skill: string) => (
                                                <span key={skill} className="px-3 py-1 bg-white border border-slate-200 text-slate-700 text-sm font-medium rounded-lg shadow-sm">
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Risks */}
                                    {result.highlights && result.highlights.length > 0 && (
                                        <div>
                                            <h4 className="text-xs font-bold text-rose-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                                                <ShieldAlert className="w-4 h-4" /> Risk Factors
                                            </h4>
                                            <ul className="space-y-3">
                                                {result.highlights.map((h: any, i: number) => (
                                                    <li key={i} className="flex gap-3 bg-rose-50 p-3 rounded-lg border border-rose-100">
                                                        <div className="mt-0.5 min-w-[4px] h-4 bg-rose-500 rounded-full"></div>
                                                        <div className="text-sm">
                                                            <p className="text-rose-900 font-bold">"{h.text}"</p>
                                                            <p className="text-rose-700 mt-1">{h.reason}</p>
                                                        </div>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </section>

            {/* Pricing Section */}
            <section id="pricing" className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-slate-900">Simple, Transparent Pricing</h2>
                        <p className="text-slate-500 mt-2">Start screening smarter today.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {/* Basic */}
                        <div className="p-8 rounded-2xl border border-slate-200 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/10 transition-all bg-white">
                            <h3 className="font-bold text-slate-900">Starter</h3>
                            <div className="my-4"><span className="text-4xl font-extrabold text-slate-900">$0</span><span className="text-slate-500">/mo</span></div>
                            <ul className="space-y-3 mb-8 text-sm text-slate-600">
                                <li className="flex gap-2"><Check className="w-4 h-4 text-emerald-500" /> 5 Resumes / month</li>
                                <li className="flex gap-2"><Check className="w-4 h-4 text-emerald-500" /> Basic Analysis</li>
                                <li className="flex gap-2"><Check className="w-4 h-4 text-emerald-500" /> Email Support</li>
                            </ul>
                            <Button variant="outline" className="w-full">Get Started</Button>
                        </div>

                        {/* Pro */}
                        <div className="p-8 rounded-2xl border-2 border-primary bg-slate-900 text-white relative shadow-2xl">
                            <div className="absolute top-0 right-0 bg-emerald-500 text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl uppercase tracking-wider">Most Popular</div>
                            <h3 className="font-bold">Pro</h3>
                            <div className="my-4"><span className="text-4xl font-extrabold text-white">$49</span><span className="text-slate-400">/mo</span></div>
                            <ul className="space-y-3 mb-8 text-sm text-slate-300">
                                <li className="flex gap-2"><Check className="w-4 h-4 text-emerald-400" /> Unlimited Resumes</li>
                                <li className="flex gap-2"><Check className="w-4 h-4 text-emerald-400" /> Deep Risk Detection</li>
                                <li className="flex gap-2"><Check className="w-4 h-4 text-emerald-400" /> Priority Support</li>
                            </ul>
                            <Button className="w-full bg-primary hover:bg-indigo-500 text-white border-none">Start Free Trial</Button>
                        </div>

                        {/* Enterprise */}
                        <div className="p-8 rounded-2xl border border-slate-200 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/10 transition-all bg-white">
                            <h3 className="font-bold text-slate-900">Enterprise</h3>
                            <div className="my-4"><span className="text-4xl font-extrabold text-slate-900">Custom</span></div>
                            <ul className="space-y-3 mb-8 text-sm text-slate-600">
                                <li className="flex gap-2"><Check className="w-4 h-4 text-emerald-500" /> Custom API Access</li>
                                <li className="flex gap-2"><Check className="w-4 h-4 text-emerald-500" /> Dedicated Account Manager</li>
                                <li className="flex gap-2"><Check className="w-4 h-4 text-emerald-500" /> SSO & Audit Logs</li>
                            </ul>
                            <Button variant="outline" className="w-full">Contact Sales</Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-slate-900 py-12 text-slate-400 border-t border-slate-800">
                <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 text-sm">
                    <div className="col-span-1 md:col-span-1">
                        <Logo className="w-8 h-8 mb-4" textClassName="text-xl text-white" />
                        <p>AI-powered intelligence for modern hiring teams.</p>
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-4">Product</h4>
                        <ul className="space-y-2">
                            <li><a href="#" className="hover:text-white">Features</a></li>
                            <li><a href="#" className="hover:text-white">Pricing</a></li>
                            <li><a href="#" className="hover:text-white">API</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-4">Company</h4>
                        <ul className="space-y-2">
                            <li><a href="#" className="hover:text-white">About</a></li>
                            <li><a href="#" className="hover:text-white">Blog</a></li>
                            <li><a href="#" className="hover:text-white">Careers</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-4">Legal</h4>
                        <ul className="space-y-2">
                            <li><a href="#" className="hover:text-white">Privacy</a></li>
                            <li><a href="#" className="hover:text-white">Terms</a></li>
                            <li><a href="#" className="hover:text-white">Security</a></li>
                        </ul>
                    </div>
                </div>
                <div className="text-center text-xs border-t border-slate-800 pt-8">
                    © 2025 PulseHire Inc. All rights reserved.
                </div>
            </footer>
        </div>
    );
}
