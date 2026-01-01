'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Logo } from '@/components/ui/logo';
import { Check, ArrowLeft, X, ShieldAlert, Sparkles, AlertTriangle, ThumbsUp, ThumbsDown, Clock, Scale } from 'lucide-react';

interface Candidate {
    id: string;
    name: string;
    role: string;
    score: number;
    status: string;
    recommendation?: string;
    confidence?: string;
    isFake?: boolean;
    topSkills: string[];
    risks?: string[];
    roleFit: string;
    experienceLevel: string;
}

export default function Compare() {
    const [candidates, setCandidates] = useState<Candidate[]>([]);
    const [selectedIds, setSelectedIds] = useState<string[]>([]);

    useEffect(() => {
        const data = localStorage.getItem('analysisResults');
        if (data) {
            setCandidates(JSON.parse(data));
        }
    }, []);

    const toggleCandidate = (id: string) => {
        if (selectedIds.includes(id)) {
            setSelectedIds(selectedIds.filter(c => c !== id));
        } else {
            if (selectedIds.length >= 3) {
                alert("You can compare up to 3 candidates at a time.");
                return;
            }
            setSelectedIds([...selectedIds, id]);
        }
    };

    const selectedCandidates = candidates.filter(c => selectedIds.includes(c.id));

    return (
        <div className="min-h-screen bg-slate-50/50 pb-20 font-sans selection:bg-indigo-100 selection:text-indigo-900">

            {/* Navbar */}
            <div className="bg-white border-b border-slate-200 sticky top-0 z-20 shadow-sm backdrop-blur-md bg-white/90">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-6">
                        <Link href="/dashboard">
                            <Logo className="w-6 h-6" textClassName="text-lg" />
                        </Link>
                        <div className="h-6 w-px bg-slate-200 mx-2 hidden sm:block"></div>
                        <Link href="/dashboard" className="flex items-center text-slate-500 hover:text-slate-900 transition-colors font-medium text-sm gap-2">
                            <ArrowLeft className="w-4 h-4" /> Back to List
                        </Link>
                    </div>
                    <div className="text-sm font-semibold text-slate-500 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
                        Evaluating: <span className="text-primary font-bold">{selectedIds.length}</span> / 3
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-indigo-100 rounded-lg text-primary">
                        <Scale className="w-6 h-6" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Compare Candidates</h1>
                        <p className="text-sm text-slate-500 font-medium">Side-by-side analysis of key metrics.</p>
                    </div>
                </div>

                {/* Selection Area */}
                {selectedIds.length < 3 && (
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Select to Compare</h3>
                        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent">
                            {candidates.filter(c => !selectedIds.includes(c.id)).map(candidate => (
                                <div key={candidate.id}
                                    className="flex-shrink-0 w-72 p-4 border border-slate-200 rounded-xl cursor-pointer hover:border-primary hover:bg-indigo-50/30 hover:shadow-lg transition-all group bg-slate-50/30"
                                    onClick={() => toggleCandidate(candidate.id)}
                                >
                                    <div className="flex justify-between items-start mb-2">
                                        <div className="font-bold text-slate-900 group-hover:text-primary transition-colors text-sm line-clamp-1">{candidate.name}</div>
                                        <Badge variant="outline" className={`text-[10px] ${candidate.recommendation === 'HIRE' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-slate-100 text-slate-600 border-slate-200'}`}>
                                            {candidate.recommendation || candidate.status}
                                        </Badge>
                                    </div>
                                    <div className="text-xs text-slate-500 mb-3 font-medium">{candidate.role}</div>
                                    <div className="flex items-center gap-2">
                                        <div className={`text-sm font-black ${candidate.score > 80 ? 'text-emerald-600' : 'text-slate-600'}`}>
                                            {candidate.score}
                                        </div>
                                        <div className="h-1.5 flex-1 bg-slate-100 rounded-full overflow-hidden">
                                            <div className={`h-full ${candidate.score > 80 ? 'bg-emerald-500' : 'bg-slate-400'}`} style={{ width: `${candidate.score}%` }} />
                                        </div>
                                    </div>
                                </div>
                            ))}
                            {candidates.length === 0 && <div className="text-slate-400 italic text-sm">No candidates available. upload some first!</div>}
                        </div>
                    </div>
                )}

                {/* Comparison Grid */}
                {selectedCandidates.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {selectedCandidates.map(candidate => (
                            <Card key={candidate.id} className={`relative border-t-4 shadow-xl transition-all hover:-translate-y-1 duration-300 ${candidate.recommendation === 'HIRE' ? 'border-t-emerald-500 shadow-emerald-100' : candidate.isFake ? 'border-t-rose-500 shadow-rose-100' : 'border-t-amber-400 shadow-amber-100'}`}>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="absolute top-2 right-2 h-7 w-7 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-full"
                                    onClick={() => toggleCandidate(candidate.id)}
                                >
                                    <X className="h-4 w-4" />
                                </Button>

                                <CardHeader className="pb-4 border-b border-slate-50">
                                    <Badge variant="outline" className="w-fit mb-2 text-[10px] uppercase tracking-wider bg-slate-50">{candidate.role || 'General'}</Badge>
                                    <CardTitle className="text-lg font-bold text-slate-900">{candidate.name}</CardTitle>
                                    <CardDescription className="text-xs font-semibold">{candidate.experienceLevel}</CardDescription>
                                </CardHeader>

                                <CardContent className="space-y-6 pt-6 bg-white/50">

                                    {/* Recommendation Row */}
                                    <div className="text-center space-y-2">
                                        <div className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm border shadow-sm ${candidate.recommendation === 'HIRE' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                                                candidate.recommendation === 'REJECT' ? 'bg-rose-50 text-rose-700 border-rose-200' : 'bg-amber-50 text-amber-700 border-amber-200'
                                            }`}>
                                            {candidate.recommendation === 'HIRE' && <ThumbsUp className="w-4 h-4" />}
                                            {candidate.recommendation === 'REJECT' && <ThumbsDown className="w-4 h-4" />}
                                            {(!candidate.recommendation || candidate.recommendation === 'CONSIDER') && <Clock className="w-4 h-4" />}
                                            {candidate.recommendation || 'CONSIDER'}
                                        </div>
                                    </div>

                                    {/* Score */}
                                    <div className="text-center p-5 bg-slate-50/80 rounded-2xl border border-slate-100">
                                        <div className={`text-5xl font-black tracking-tight ${candidate.score > 80 ? 'text-emerald-600' : candidate.score < 50 ? 'text-rose-600' : 'text-slate-700'}`}>
                                            {candidate.score}
                                        </div>
                                        <div className="text-[10px] text-slate-400 uppercase tracking-widest font-bold mt-2">Match Score</div>
                                    </div>

                                    {/* Risk Analysis */}
                                    <div>
                                        <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3 border-b border-slate-100 pb-1">Risk Assessment</h4>
                                        {candidate.risks && candidate.risks.length > 0 ? (
                                            <div className="space-y-2">
                                                {candidate.risks.map((risk, i) => (
                                                    <div key={i} className="flex items-start gap-2.5 text-xs font-medium text-rose-700 bg-rose-50 p-3 rounded-lg border border-rose-100">
                                                        <ShieldAlert className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                                                        {risk}
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="flex items-center gap-2.5 text-xs font-medium text-emerald-700 bg-emerald-50 p-3 rounded-lg border border-emerald-100">
                                                <Check className="w-3.5 h-3.5 flex-shrink-0" /> No critical risks detected
                                            </div>
                                        )}
                                    </div>

                                    {/* Skills */}
                                    <div>
                                        <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3 border-b border-slate-100 pb-1">Top Skills</h4>
                                        <div className="flex flex-wrap gap-1.5">
                                            {candidate.topSkills.slice(0, 5).map(skill => (
                                                <span key={skill} className="px-2.5 py-1 bg-white text-slate-600 text-[11px] font-semibold rounded-md border border-slate-200 shadow-sm">
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                </CardContent>
                            </Card>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-32 text-slate-400 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/30">
                        <Scale className="w-12 h-12 text-slate-200 mb-4" />
                        <p className="font-medium text-slate-500">Select candidates above to compare side-by-side.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
