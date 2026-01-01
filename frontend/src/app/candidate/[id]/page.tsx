'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Logo } from '@/components/ui/logo';
import { ArrowLeft, CheckCircle2, ShieldAlert, Zap, AlertTriangle, FileText, Share2, Briefcase, ThumbsUp, ThumbsDown, Clock, Search } from 'lucide-react';

interface Candidate {
    id: string;
    name: string;
    role: string;
    score: number;
    status: string;
    confidence?: string;
    recommendation?: string;
    isFake?: boolean;
    topSkills: string[];
    missingSkills: string[];
    reasons?: string[];
    risks?: string[];
    summary: string;
    roleFit: string;
    experienceLevel: string;
    reasoning?: string;
}

export default function CandidateDetail() {
    const params = useParams();
    const router = useRouter();
    const id = Array.isArray(params.id) ? params.id[0] : params.id;

    const [candidate, setCandidate] = useState<Candidate | null>(null);

    useEffect(() => {
        if (!id) return;
        const stored = localStorage.getItem('analysisResults');
        if (stored) {
            const candidates = JSON.parse(stored);
            const found = candidates.find((c: Candidate) => c.id === id);
            if (found) {
                setCandidate(found);
                return;
            }
        }
        router.push('/dashboard');
    }, [id, router]);

    if (!candidate) return <div className="min-h-screen bg-slate-50 flex items-center justify-center p-20"><div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" /></div>;

    const isRisk = candidate.isFake || candidate.status === 'Risky';
    const scoreColor = candidate.score > 80 ? 'text-emerald-600' : candidate.score > 50 ? 'text-amber-600' : 'text-rose-600';
    const strokeColor = candidate.score > 80 ? 'stroke-emerald-500' : candidate.score > 50 ? 'stroke-amber-500' : 'stroke-rose-500';

    // Decision Logic Visuals
    const decisionIcon = candidate.recommendation === 'HIRE' ? <ThumbsUp className="w-5 h-5 mr-3" /> : candidate.recommendation === 'REJECT' ? <ThumbsDown className="w-5 h-5 mr-3" /> : <Clock className="w-5 h-5 mr-3" />;
    const decisionBg = candidate.recommendation === 'HIRE' ? 'bg-emerald-50 border-emerald-200' : candidate.recommendation === 'REJECT' ? 'bg-rose-50 border-rose-200' : 'bg-amber-50 border-amber-200';
    const decisionText = candidate.recommendation === 'HIRE' ? 'text-emerald-800' : candidate.recommendation === 'REJECT' ? 'text-rose-800' : 'text-amber-800';

    return (
        <div className="min-h-screen bg-slate-50/50 pb-20 font-sans selection:bg-indigo-100 selection:text-indigo-900">
            {/* Navbar */}
            <div className="bg-white border-b border-slate-200 sticky top-0 z-20 shadow-sm backdrop-blur-md bg-white/90">
                <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-6">
                        <Link href="/dashboard">
                            <Logo className="w-6 h-6" textClassName="text-lg" />
                        </Link>
                        <div className="h-6 w-px bg-slate-200 mx-2 hidden sm:block"></div>
                        <Link href="/dashboard" className="flex items-center text-slate-500 hover:text-slate-900 transition-colors font-medium text-sm gap-2">
                            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
                        </Link>
                    </div>
                    <div className="flex gap-3">
                        <Button variant="outline" size="sm" className="hidden sm:flex hover:bg-slate-50">
                            <Share2 className="w-4 h-4 mr-2" /> Share
                        </Button>
                        {candidate.recommendation === 'HIRE' && (
                            <Button size="sm" className="bg-primary hover:bg-primary/90 shadow-md shadow-primary/20">Schedule Interview</Button>
                        )}
                        {candidate.recommendation === 'REJECT' && (
                            <Button size="sm" variant="outline" className="text-rose-600 hover:bg-rose-50 border-rose-200 hover:border-rose-300">Archive Profile</Button>
                        )}
                    </div>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700">

                {/* Left Col: Overview */}
                <div className="space-y-6">
                    {/* Key Decision Card */}
                    <Card className={`overflow-hidden border-0 shadow-xl ring-1 ring-black/5 ${decisionBg}`}>
                        <div className={`h-1.5 w-full ${candidate.recommendation === 'HIRE' ? 'bg-emerald-500' : candidate.recommendation === 'REJECT' ? 'bg-rose-500' : 'bg-amber-500'}`} />
                        <CardHeader className="pb-2 pt-6">
                            <div className="flex justify-between items-center">
                                <span className={`text-xs font-bold uppercase tracking-widest opacity-80 ${decisionText}`}>AI Recommendation</span>
                                {isRisk && <Badge variant="destructive" className="animate-pulse bg-rose-500 text-white border-0">Risk Detected</Badge>}
                            </div>
                        </CardHeader>
                        <CardContent className="pb-8">
                            <div className={`flex items-center mb-2 ${decisionText}`}>
                                {decisionIcon}
                                <span className="text-4xl font-extrabold tracking-tight">{candidate.recommendation || 'CONSIDER'}</span>
                            </div>
                            <p className={`text-sm font-medium opacity-80 leading-snug ${decisionText}`}>
                                Based on {candidate.roleFit} fit for <span className="underline decoration-dotted underline-offset-2 font-bold">{candidate.role || 'Role'}</span>.
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="border-slate-200 shadow-lg">
                        <CardHeader>
                            <CardTitle className="text-xl font-bold text-slate-900">{candidate.name}</CardTitle>
                            <CardDescription className="flex items-center gap-2 mt-1">
                                <Briefcase className="w-3.5 h-3.5" /> <span className="font-semibold text-slate-700">{candidate.role || 'Candidate'}</span> • {candidate.experienceLevel}
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-8">
                            {/* Score Circle */}
                            <div className="flex flex-col items-center justify-center py-2 relative group cursor-help">
                                {/* Tooltip hint could go here */}
                                <svg className="w-40 h-40 transform -rotate-90">
                                    <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="10" fill="transparent" className="text-slate-100" />
                                    <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="10" fill="transparent"
                                        strokeDasharray={439.82}
                                        strokeDashoffset={439.82 - (439.82 * candidate.score) / 100}
                                        className={`${strokeColor} transition-all duration-1000 ease-out`}
                                        strokeLinecap="round"
                                    />
                                </svg>
                                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                                    <span className={`text-4xl font-black tracking-tighter ${scoreColor}`}>{candidate.score}</span>
                                </div>
                                <div className="absolute -bottom-4 px-4 py-1.5 bg-white shadow-md border border-slate-100 rounded-full text-[10px] font-bold text-slate-400 tracking-widest uppercase">
                                    Match Score
                                </div>
                            </div>

                            <div className="text-sm text-slate-600 text-center font-medium leading-relaxed px-4 italic">
                                "{candidate.summary}"
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-slate-200">
                        <CardHeader className="pb-3 border-b border-slate-50"><CardTitle className="text-xs font-bold uppercase tracking-widest text-slate-400">Skills Analysis</CardTitle></CardHeader>
                        <CardContent className="space-y-6 pt-6">
                            <div>
                                <div className="text-[13px] font-bold mb-3 flex items-center gap-2 text-emerald-700">
                                    <CheckCircle2 className="w-4 h-4" /> Matched Skills
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {candidate.topSkills.map(s => (
                                        <Badge key={s} variant="secondary" className="bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border-emerald-100 px-2.5 py-1 font-medium">{s}</Badge>
                                    ))}
                                </div>
                            </div>
                            {candidate.missingSkills.length > 0 && (
                                <div>
                                    <div className="text-[13px] font-bold mb-3 flex items-center gap-2 text-amber-600">
                                        <AlertTriangle className="w-4 h-4" /> Missing / Gaps
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {candidate.missingSkills.map(s => (
                                            <Badge key={s} variant="outline" className="text-slate-500 border-slate-200 decoration-dotted bg-slate-50">{s}</Badge>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Right Col: Deep Dive */}
                <div className="lg:col-span-2 space-y-6">

                    {/* Risk Analysis Panel */}
                    {(candidate.risks && candidate.risks.length > 0) || candidate.isFake ? (
                        <Card className="border-rose-200 bg-rose-50/20 shadow-sm animate-in fade-in slide-in-from-bottom-2 duration-700 delay-150">
                            <CardHeader className="border-b border-rose-100 bg-rose-50/50">
                                <CardTitle className="flex items-center text-rose-700 text-base">
                                    <ShieldAlert className="w-5 h-5 mr-2" /> Critical Risk Factors
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="pt-6">
                                <ul className="space-y-3">
                                    {candidate.risks?.map((risk, i) => (
                                        <li key={i} className="flex items-start text-sm text-rose-900 font-medium bg-white p-3 rounded-lg border border-rose-100 shadow-sm">
                                            <span className="mr-3 text-rose-500">•</span> {risk}
                                        </li>
                                    ))}
                                    {candidate.isFake && (
                                        <li className="flex items-start text-sm text-rose-900 font-bold mt-2 bg-rose-100 p-4 rounded-lg border border-rose-200">
                                            <span className="mr-3 text-xl">🚨</span> ALERT: This resume exhibits high-probability patterns of being AI-generated or fake.
                                        </li>
                                    )}
                                </ul>
                            </CardContent>
                        </Card>
                    ) : null}

                    {/* AI Reasoning Panel */}
                    <Card className="shadow-lg border-slate-200 animate-in fade-in slide-in-from-bottom-2 duration-700 delay-100">
                        <CardHeader className="border-b border-slate-50 bg-slate-50/30">
                            <div className="flex items-center justify-between">
                                <CardTitle className="flex items-center text-slate-800 text-base">
                                    <Zap className="w-5 h-5 mr-3 text-amber-500 fill-amber-500" /> Assessment Logic
                                </CardTitle>
                                <Badge variant="outline" className="text-xs font-normal text-slate-500">GPT-4 Logic</Badge>
                            </div>
                            <CardDescription>Breakdown of why the AI assigned this score.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4 pt-6">
                            {candidate.reasons && candidate.reasons.length > 0 ? (
                                <div className="grid grid-cols-1 gap-3">
                                    {candidate.reasons.map((reason, i) => (
                                        <div key={i} className="flex gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-primary/20 hover:bg-indigo-50/30 transition-colors group">
                                            <div className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-primary group-hover:text-white transition-colors">
                                                <CheckCircle2 className="w-4 h-4 text-primary group-hover:text-white" />
                                            </div>
                                            <span className="text-sm text-slate-700 leading-relaxed font-medium">{reason}</span>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-sm text-slate-600 leading-relaxed p-4 bg-slate-50 rounded-lg">
                                    {candidate.reasoning || "Reasoning data unavailable for this older record."}
                                </p>
                            )}
                        </CardContent>
                    </Card>

                    {/* Resume Viewer Placeholder */}
                    <Card className="bg-slate-900 text-slate-300 border-slate-800 overflow-hidden shadow-2xl">
                        <CardHeader className="bg-slate-950 border-b border-slate-800 py-3">
                            <CardTitle className="text-white flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
                                <FileText className="w-4 h-4 text-primary" /> Resume Preview
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="min-h-[400px] flex flex-col items-center justify-center relative bg-[#0f172a]">
                            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]"></div>
                            <div className="w-24 h-32 bg-slate-800 rounded mb-4 shadow-xl border border-slate-700 rotate-3 transform transition-transform hover:rotate-0 duration-500 flex items-center justify-center">
                                <div className="w-16 h-1 bg-slate-600 mb-1 rounded-full"></div>
                                <div className="absolute top-8 left-4 w-12 h-1 bg-slate-700 rounded-full"></div>
                                <div className="absolute top-12 left-4 w-14 h-1 bg-slate-700 rounded-full"></div>
                            </div>
                            <p className="text-sm font-semibold text-slate-400">Document preview optimized for hiring manager review.</p>
                            <p className="text-xs text-slate-600 mt-2">(Not available in demo mode)</p>
                        </CardContent>
                    </Card>

                </div>

            </div>
        </div>
    );
}
