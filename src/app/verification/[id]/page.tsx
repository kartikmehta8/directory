"use client";

import { Share2, CheckCircle, ShieldCheck, Fingerprint, Activity, Cpu, Bot, Lock, ArrowLeft, ExternalLink, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { use } from "react";

const SelfLogo = ({ className = "w-6 h-6" }: { className?: string }) => (
    <img
        src="https://play-lh.googleusercontent.com/TTS_HaMxf8l_QDm-xmwHgAq8rNhabQ0prLWajAatfCEtm6cE2f9cES-479hOvsSk3q_L"
        alt="Self Protocol Logo"
        className={`${className} rounded bg-white object-contain p-0.5 shadow-sm border border-slate-100/50`}
    />
);

const verificationData = {
    name: "nftwhale.eth",
    level: "Lv. 4 Guardian",
    image: "https://api.dicebear.com/7.x/pixel-art/svg?seed=alex",
    verified: true,
    walletId: "0x71C...a29",
    stats: {
        proofs: "1,240",
        age: "2.4y",
        humanity: "99.9%",
    },
    agents: [
        {
            id: "agent-1",
            name: "Nexus-Sentinel v2.4",
            status: "Operational",
            trust: "High Trust",
            type: "DeFi Execution",
            authorizedBy: "0x71C...a29",
            uptime: "99.99%",
            icon: <Bot className="w-6 h-6 text-indigo-500" />,
            bg: "bg-indigo-50",
        },
        {
            id: "agent-2",
            name: "Oracle-Node #019",
            status: "Standby",
            trust: "Proof Verified",
            type: "Data Aggregation",
            authorizedBy: "0x71C...a29",
            uptime: "98.50%",
            icon: <Cpu className="w-6 h-6 text-slate-500" />,
            bg: "bg-slate-100",
        },
        {
            id: "agent-3",
            name: "Vault-Guard",
            status: "Operational",
            trust: "Secure",
            type: "Asset Protection",
            authorizedBy: "0x71C...a29",
            uptime: "100.0%",
            icon: <Lock className="w-6 h-6 text-emerald-500" />,
            bg: "bg-emerald-50",
        },
        {
            id: "agent-4",
            name: "Governance-Bot",
            status: "Inactive",
            trust: "Pending Review",
            type: "DAO Voting",
            authorizedBy: "0x71C...a29",
            uptime: "0.0%",
            icon: <Activity className="w-6 h-6 text-amber-500" />,
            bg: "bg-amber-50",
        }
    ],
};

export default function VerificationPage({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = use(params);

    return (
        <div className="min-h-screen bg-[#fafafa] text-slate-900 font-sans">
            {/* Navigation */}
            <nav className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white/95 backdrop-blur-xl transition-all">
                <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-6">
                        <Link href="/" className="flex items-center gap-2 font-heading font-bold text-2xl tracking-tighter hover:opacity-80 transition-opacity text-black cursor-pointer">
                            <SelfLogo className="w-8 h-8" />
                            Self
                        </Link>
                        <div className="hidden md:flex items-center gap-6 text-sm font-bold text-slate-500 border-l border-slate-200 pl-6 h-6">
                            <Link href="/sdk" className="hover:text-black transition-colors">
                                SDK Guide
                            </Link>
                        </div>
                    </div>
                    <Link href="/dashboard">
                        <Button className="bg-black hover:bg-black/90 text-white rounded-lg px-6 h-11 font-bold tracking-wide transition-all">
                            Connect Wallet
                        </Button>
                    </Link>
                </div>
            </nav>

            {/* Main Content Area */}
            <main className="container mx-auto px-6 py-10 max-w-7xl">

                {/* Top Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6 border-b border-slate-200 pb-8">
                    <div className="flex items-center gap-6">
                        <div className="relative">
                            <Avatar className="w-24 h-24 !rounded-3xl border-4 border-white shadow-md bg-slate-50">
                                <AvatarImage src={verificationData.image} alt={verificationData.name} className="object-contain p-1 rendering-pixelated !rounded-3xl" />
                                <AvatarFallback className="bg-slate-100 text-slate-500 text-2xl font-bold !rounded-3xl">{verificationData.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            {verificationData.verified && (
                                <div className="absolute -bottom-2 -right-2 z-10">
                                    <SelfLogo className="w-6 h-6" />
                                </div>
                            )}
                        </div>
                        <div>
                            <h1 className="text-3xl font-heading tracking-tight text-slate-900 flex items-center gap-3">
                                {verificationData.name}
                                <Badge variant="outline" className="bg-indigo-50 text-indigo-700 border-indigo-200 font-bold uppercase tracking-wider text-[10px] mt-1">
                                    {verificationData.level}
                                </Badge>
                            </h1>
                            <p className="text-slate-500 font-mono text-sm mt-2 flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                                Connected Wallet: {verificationData.walletId}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-8 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm w-full md:w-auto">
                        <div className="text-center px-4">
                            <p className="text-2xl font-extrabold text-slate-900">{verificationData.stats.humanity}</p>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-1">Humanity</p>
                        </div>
                        <div className="w-px h-10 bg-slate-200"></div>
                        <div className="text-center px-4">
                            <p className="text-2xl font-extrabold text-slate-900">{verificationData.stats.proofs}</p>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-1">ZK Proofs</p>
                        </div>
                        <div className="w-px h-10 bg-slate-200"></div>
                        <div className="text-center px-4">
                            <p className="text-2xl font-extrabold text-slate-900">{verificationData.stats.age}</p>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-1">Age</p>
                        </div>
                    </div>
                </div>

                {/* Central Dashboard Wrapper */}
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

                    {/* Sidebar Info */}
                    <div className="lg:col-span-1 space-y-6">
                        <Card className="border border-indigo-100 bg-gradient-to-br from-indigo-50 to-white shadow-sm rounded-3xl">
                            <CardHeader>
                                <CardTitle className="text-base font-bold flex items-center gap-2">
                                    <Lock className="w-5 h-5 text-indigo-600" /> Web3 Authorization
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                                    This directory tracks all AI agents and smart contracts explicitly authorized directly by the registered human identity via SelfClaw API.
                                </p>
                                <Button className="w-full bg-white border border-slate-200 text-slate-900 hover:bg-slate-50 font-semibold shadow-sm rounded-xl">
                                    <ExternalLink className="w-4 h-4 mr-2 text-slate-400" />
                                    View Registry On-Chain
                                </Button>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Main Agent Grid */}
                    <div className="lg:col-span-3 space-y-6">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-heading text-slate-900">Active SelfClaw Agents</h2>
                            <Badge className="bg-indigo-100 text-indigo-700 hover:bg-indigo-100 px-3 py-1 font-mono text-xs rounded-md">
                                3/4 OPERATIONAL
                            </Badge>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {verificationData.agents.map((agent) => (
                                <Card key={agent.id} className="border border-slate-200 shadow-sm hover:shadow-md transition-all bg-white group rounded-lg cursor-pointer overflow-hidden">
                                    <CardContent className="p-2.5 flex items-center justify-between gap-3">
                                        <div className="flex items-center gap-2.5 min-w-0">
                                            <div className={`p-2 rounded-md ${agent.bg} flex items-center justify-center shrink-0`}>
                                                {agent.icon}
                                            </div>
                                            <div className="min-w-0">
                                                <div className="flex items-center gap-2 mb-0.5">
                                                    <h3 className="font-heading text-sm font-bold text-slate-900 truncate leading-none">{agent.name}</h3>
                                                    <Badge variant="outline" className={`font-mono text-[8px] uppercase font-bold tracking-tight px-1 py-0 rounded-sm leading-none h-[14px] flex items-center ${agent.status === 'Operational' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                                                        agent.status === 'Standby' ? 'bg-slate-100 text-slate-700 border-slate-200' :
                                                            'bg-amber-50 text-amber-700 border-amber-100'
                                                        }`}>
                                                        {agent.status === 'Operational' && <span className="w-1 h-1 rounded-full bg-emerald-500 mr-0.5 animate-pulse inline-block"></span>}
                                                        {agent.status}
                                                    </Badge>
                                                </div>
                                                <p className="text-[10px] font-bold text-primary leading-none truncate">{agent.type}</p>
                                            </div>
                                        </div>

                                        <div className="flex flex-col items-end shrink-0 text-right">
                                            <div className="flex flex-col sm:flex-row sm:gap-3 text-[9px] gap-0.5">
                                                <span className="font-bold text-slate-400 uppercase">Trust <span className="text-slate-700">{agent.trust}</span></span>
                                                <span className="font-bold text-slate-400 uppercase">Uptime <span className="text-slate-700 font-mono">{agent.uptime}</span></span>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
