'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/ui/logo';
import { ArrowLeft, User, ChevronRight, ShieldAlert, Sparkles, Filter, MoreHorizontal, ArrowUpRight, Search, FileText } from 'lucide-react';

interface Candidate {
    id: string;
    name: string;
    role: string;
    score: number;
    status: string;
    confidence?: string;
    isFake?: boolean;
    recommendation?: string;
    topSkills: string[];
}

export default function Dashboard() {
    const [candidates, setCandidates] = useState<Candidate[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterRole, setFilterRole] = useState('All');
    const [filterStatus, setFilterStatus] = useState('All');

    useEffect(() => {
        fetchCandidates();
    }, []);

    const fetchCandidates = async () => {
        try {
            const res = await fetch('http://localhost:5000/api/candidates');
            const data = await res.json();
            if (Array.isArray(data)) {
                setCandidates(data);
            }
        } catch (error) {
            console.error('Failed to fetch candidates:', error);
        } finally {
            setLoading(false);
        }
    };

    const getScoreColor = (score: number) => {
        if (score >= 80) return 'text-emerald-600';
        if (score >= 60) return 'text-amber-600';
        return 'text-rose-600';
    };

    // Derived State for Stats
    const totalCandidates = candidates.length;
    const strongMatches = candidates.filter(c => c.recommendation === 'HIRE').length;
    const riskyCandidates = candidates.filter(c => c.isFake).length;

    // Filtering Logic
    const filteredCandidates = candidates.filter(candidate => {
        const matchesSearch = candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            candidate.role.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesRole = filterRole === 'All' || candidate.role === filterRole;

        let matchesStatus = true;
        if (filterStatus === 'Strong') matchesStatus = candidate.recommendation === 'HIRE';
        if (filterStatus === 'Risky') matchesStatus = candidate.isFake === true;
        if (filterStatus === 'Review') matchesStatus = candidate.recommendation === 'CONSIDER';

        return matchesSearch && matchesRole && matchesStatus;
    });

    const uniqueRoles = ['All', ...Array.from(new Set(candidates.map(c => c.role)))];

    return (
        <div className="min-h-screen bg-slate-50/50 pb-20 font-sans selection:bg-indigo-100 selection:text-indigo-900">
            {/* Navigation */}
            <div className="bg-white border-b border-slate-200 sticky top-0 z-20 backdrop-blur-md bg-white/90">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <Link href="/">
                        <Logo className="w-6 h-6" textClassName="text-lg" />
                    </Link>
                    <div className="flex items-center gap-4">
                        <Link href="/#upload-section">
                            <Button size="sm" className="hidden sm:flex bg-slate-900 text-white hover:bg-slate-800">
                                <ArrowUpRight className="mr-2 h-4 w-4" /> Upload New
                            </Button>
                        </Link>
                        <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-indigo-500 to-violet-500 text-white flex items-center justify-center font-bold text-xs shadow-md cursor-pointer hover:shadow-lg transition-shadow">
                            JS
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">

                {/* Stats Overview */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                        <div className="flex justify-between items-start mb-2">
                            <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600"><FileText className="w-5 h-5" /></div>
                            <span className="text-xs font-bold bg-indigo-50 text-indigo-700 px-2 py-1 rounded-full">Total</span>
                        </div>
                        <div className="text-3xl font-black text-slate-900">{totalCandidates}</div>
                        <p className="text-slate-500 text-sm mt-1">Resumes Analyzed</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                        <div className="flex justify-between items-start mb-2">
                            <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600"><Sparkles className="w-5 h-5" /></div>
                            <span className="text-xs font-bold bg-emerald-50 text-emerald-700 px-2 py-1 rounded-full">Top Talent</span>
                        </div>
                        <div className="text-3xl font-black text-slate-900">{strongMatches}</div>
                        <p className="text-slate-500 text-sm mt-1">Strong Candidates</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                        <div className="flex justify-between items-start mb-2">
                            <div className="p-2 bg-rose-50 rounded-lg text-rose-600"><ShieldAlert className="w-5 h-5" /></div>
                            <span className="text-xs font-bold bg-rose-50 text-rose-700 px-2 py-1 rounded-full">Action Needed</span>
                        </div>
                        <div className="text-3xl font-black text-slate-900">{riskyCandidates}</div>
                        <p className="text-slate-500 text-sm mt-1">Flagged as Risky</p>
                    </div>
                </div>

                {/* Filters & Controls */}
                <div className="flex flex-col md:flex-row gap-4 justify-between items-center sticky top-20 z-10 py-4 bg-slate-50/50 backdrop-blur-sm -mx-6 px-6 border-b border-transparent md:border-slate-200/50">
                    <div className="relative w-full md:w-96 group">
                        <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400 group-focus-within:text-primary transition-colors" />
                        <input
                            type="text"
                            placeholder="Search by name or role..."
                            className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all shadow-sm"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 no-scrollbar">
                        <select
                            className="h-9 px-3 text-sm font-medium bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-primary text-slate-600 cursor-pointer shadow-sm"
                            value={filterRole}
                            onChange={(e) => setFilterRole(e.target.value)}
                        >
                            {uniqueRoles.map(role => <option key={role} value={role}>{role}</option>)}
                        </select>

                        <div className="flex bg-white rounded-lg border border-slate-200 p-1 shadow-sm">
                            <button onClick={() => setFilterStatus('All')} className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${filterStatus === 'All' ? 'bg-slate-100 text-slate-900' : 'text-slate-500 hover:text-slate-900'}`}>All</button>
                            <button onClick={() => setFilterStatus('Strong')} className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${filterStatus === 'Strong' ? 'bg-emerald-50 text-emerald-700' : 'text-slate-500 hover:text-emerald-700'}`}>Strong</button>
                            <button onClick={() => setFilterStatus('Risky')} className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${filterStatus === 'Risky' ? 'bg-rose-50 text-rose-700' : 'text-slate-500 hover:text-rose-700'}`}>Risky</button>
                        </div>
                    </div>
                </div>

                {/* Grid */}
                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="h-64 bg-white rounded-xl border border-slate-200 animate-pulse"></div>
                        ))}
                    </div>
                ) : filteredCandidates.length === 0 ? (
                    <div className="text-center py-24 bg-white rounded-2xl border border-dashed border-slate-200">
                        <div className="mx-auto w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                            <Search className="w-8 h-8 text-slate-300" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-900">No candidates found</h3>
                        <p className="text-slate-500 mt-1 max-w-sm mx-auto text-sm">Try adjusting your filters or upload more resumes.</p>
                        <Button variant="outline" className="mt-6" onClick={() => { setSearchTerm(''); setFilterRole('All'); setFilterStatus('All') }}>Clear Filters</Button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredCandidates.map((candidate, index) => (
                            <Card
                                key={candidate.id}
                                className={`group hover:shadow-xl hover:shadow-indigo-500/10 hover:-translate-y-1 transition-all duration-300 border-t-4 animate-slide-up bg-white ${candidate.recommendation === 'HIRE' ? 'border-t-emerald-500' : candidate.isFake ? 'border-t-rose-500' : 'border-t-amber-400'}`}
                                style={{ animationDelay: `${index * 50}ms` }}
                            >
                                <CardHeader className="pb-3 pt-5 px-5">
                                    <div className="flex justify-between items-start">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-md ${candidate.recommendation === 'HIRE' ? 'bg-gradient-to-br from-emerald-400 to-emerald-600' : candidate.isFake ? 'bg-gradient-to-br from-rose-400 to-rose-600' : 'bg-gradient-to-br from-amber-400 to-amber-600'}`}>
                                                {candidate.name.charAt(0)}
                                            </div>
                                            <div>
                                                <CardTitle className="text-base font-bold text-slate-900 line-clamp-1">{candidate.name}</CardTitle>
                                                <CardDescription className="text-xs font-medium text-slate-500 line-clamp-1">
                                                    {candidate.role}
                                                </CardDescription>
                                            </div>
                                        </div>
                                        {candidate.isFake && (
                                            <Badge variant="destructive" className="bg-rose-50 text-rose-600 hover:bg-rose-100 border-rose-100 flex items-center gap-1 shadow-sm px-2 py-0.5">
                                                <ShieldAlert className="w-3 h-3" /> RISK
                                            </Badge>
                                        )}
                                        {candidate.recommendation === 'HIRE' && (
                                            <Badge className="bg-emerald-50 text-emerald-600 hover:bg-emerald-100 border-emerald-100 flex items-center gap-1 shadow-sm px-2 py-0.5 pointer-events-none">
                                                STRONG
                                            </Badge>
                                        )}
                                    </div>
                                </CardHeader>

                                <CardContent className="space-y-4 px-5">
                                    <div className="flex items-center justify-between p-3 bg-slate-50/80 rounded-lg border border-slate-100 group-hover:border-indigo-100 transition-colors">
                                        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Match Score</span>
                                        <div className="flex items-center gap-1">
                                            <span className={`text-2xl font-black tracking-tight ${getScoreColor(candidate.score)}`}>
                                                {candidate.score}
                                            </span>
                                            <span className="text-xs text-slate-400 font-bold mb-1">%</span>
                                        </div>
                                    </div>

                                    <div className="space-y-2.5">
                                        <div className="flex justify-between text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                                            <span>Top Skills</span>
                                        </div>
                                        <div className="flex flex-wrap gap-1.5 h-16 content-start overflow-hidden relative">
                                            {candidate.topSkills.slice(0, 5).map((skill) => (
                                                <span key={skill} className="px-2 py-1 bg-white border border-slate-200 rounded-md text-[11px] text-slate-600 font-medium shadow-sm">
                                                    {skill}
                                                </span>
                                            ))}
                                            <div className="absolute bottom-0 w-full h-8 bg-gradient-to-t from-white to-transparent"></div>
                                        </div>
                                    </div>
                                </CardContent>

                                <CardFooter className="pt-2 px-5 pb-5">
                                    <Link href={`/candidate/${candidate.id}`} className="w-full">
                                        <Button variant="ghost" className="w-full justify-between hover:bg-indigo-50 hover:text-primary group-hover:border-primary/20 border border-transparent transition-all h-9 text-xs font-semibold text-slate-500">
                                            View Analysis
                                            <ChevronRight className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100" />
                                        </Button>
                                    </Link>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

