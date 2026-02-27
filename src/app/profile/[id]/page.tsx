"use client";

import { Share2, CheckCircle, ShieldCheck, ExternalLink, Activity, ArrowLeft, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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

// Mock data (in a real app, fetch based on ID)
const human = {
    id: 4,
    name: "nftwhale.eth",
    handle: "@whale.verified",
    memberSince: "Oct 2023",
    image: "https://api.dicebear.com/7.x/pixel-art/svg?seed=alex",
    verified: true,
    bio: "Product Designer and tech enthusiast exploring the intersection of decentralized identity and human-centric UI. Building the future of provenance on-chain.",
    wallet: "0x71C8a4C3b9...4F29a29",
    trustScore: "99.8%",
    zKProofs: 124,
};

export default function ProfilePage({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = use(params);

    return (
        <div className="min-h-screen bg-[#fafafa] text-slate-900 font-sans">
            {/* Navigation */}
            <nav className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white/95 backdrop-blur-xl transition-all">
                <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-6">
                        <Link href="/" className="flex items-center gap-2 font-heading font-bold text-2xl tracking-tighter hover:opacity-80 transition-opacity text-black">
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
            <main className="container mx-auto px-6 py-12 max-w-6xl">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                    {/* Left Column - Profile Card */}
                    <div className="lg:col-span-4 space-y-6">
                        <Card className="border border-slate-200 shadow-sm rounded-[2rem] overflow-hidden bg-white">
                            <div className="h-32 bg-gradient-to-br from-indigo-500 via-purple-500 to-indigo-600 relative">
                                {/* Abstract Pattern overlay */}
                                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
                            </div>
                            <CardContent className="px-8 pb-8 pt-0 relative flex flex-col items-center text-center">
                                <div className="relative -mt-16 mb-4">
                                    <Avatar className="w-32 h-32 !rounded-3xl border-4 border-white shadow-lg bg-slate-50">
                                        <AvatarImage src={human.image} alt={human.name} className="object-contain p-1 rendering-pixelated !rounded-3xl" />
                                        <AvatarFallback className="bg-slate-100 text-slate-500 text-3xl font-bold !rounded-3xl">{human.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    {human.verified && (
                                        <div className="absolute -bottom-2 -right-2 z-10">
                                            <SelfLogo className="w-6 h-6" />
                                        </div>
                                    )}
                                </div>

                                <h1 className="text-2xl font-heading tracking-tight text-slate-900">{human.name}</h1>
                                <p className="text-primary font-bold mt-1.5 bg-indigo-50 px-3 py-1 rounded-full text-xs uppercase tracking-wide inline-block">
                                    {human.handle}
                                </p>

                                <div className="w-full flex justify-center mt-6 pt-6 border-t border-slate-100">
                                    <div className="text-sm text-slate-500 font-medium flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                                        Active since {human.memberSince}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Quick Actions / Integration */}
                        <Card className="border border-slate-200 shadow-sm rounded-3xl bg-white">
                            <CardContent className="p-6">
                                <h3 className="font-heading font-bold text-slate-900 mb-4 text-sm uppercase tracking-wider">Web3 Integrations</h3>
                                <div className="space-y-3">
                                    <Link href="/dashboard" className="block">
                                        <Button variant="outline" className="w-full justify-start rounded-xl border-slate-200 hover:bg-slate-50 hover:text-primary transition-colors">
                                            <Lock className="w-4 h-4 mr-3 text-slate-400" /> Verify Identity in dApp
                                        </Button>
                                    </Link>
                                    <Link href={`/verification/${resolvedParams.id}`} className="block">
                                        <Button variant="outline" className="w-full justify-start rounded-xl border-slate-200 hover:bg-slate-50 hover:text-primary transition-colors">
                                            <Activity className="w-4 h-4 mr-3 text-slate-400" /> View Delegated Agents
                                        </Button>
                                    </Link>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Right Column - Details & Identity */}
                    <div className="lg:col-span-8 space-y-6">

                        {/* The Verification Banner */}
                        <Card className="border border-indigo-100 bg-gradient-to-r from-indigo-50 via-white to-white shadow-sm overflow-hidden rounded-3xl">
                            <CardContent className="p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                                <div className="flex items-start gap-5">
                                    <div className="bg-white p-3 rounded-2xl shadow-sm border border-indigo-100 shrink-0">
                                        <ShieldCheck className="w-8 h-8 text-primary" />
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-heading text-slate-900 tracking-tight flex items-center gap-2">
                                            Cryptographically Verified Human
                                            <Badge className="bg-green-100 hover:bg-green-100 text-green-700 font-mono text-xs rounded-md shadow-none py-0.5">Lv. 4</Badge>
                                        </h2>
                                        <p className="text-slate-600 mt-2 text-[15px] leading-relaxed max-w-xl">
                                            This identity has been verified via the Self.xyz protocol using Zero-Knowledge proofs.
                                            Biometric data matches 1-to-1 with governmental ID securely, without exposing PII.
                                        </p>
                                    </div>
                                </div>
                                <Button variant="outline" className="shrink-0 bg-white border-slate-200 hover:bg-slate-50 hover:text-primary rounded-xl font-medium shadow-sm">
                                    View On-Chain Proof
                                    <ExternalLink className="w-4 h-4 ml-2 text-slate-400" />
                                </Button>
                            </CardContent>
                        </Card>

                        {/* Two Grid Layout for Stats & Bio */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Digital Footprint Stats */}
                            <Card className="border border-slate-200 shadow-sm rounded-3xl bg-white">
                                <CardHeader>
                                    <CardTitle className="text-sm font-bold uppercase tracking-wider text-slate-500">Identity Metrics</CardTitle>
                                </CardHeader>
                                <CardContent className="grid grid-cols-2 gap-6">
                                    <div>
                                        <p className="text-3xl font-extrabold text-slate-900 tracking-tight">{human.trustScore}</p>
                                        <p className="text-sm font-semibold text-slate-500 mt-1">Trust Score</p>
                                    </div>
                                    <div>
                                        <p className="text-3xl font-extrabold text-slate-900 tracking-tight">{human.zKProofs}</p>
                                        <p className="text-sm font-semibold text-slate-500 mt-1">ZK Proofs Generated</p>
                                    </div>
                                    <div className="col-span-2">
                                        <p className="text-sm font-mono text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-100 break-all">
                                            <span className="text-slate-400 mr-2">Wallet:</span> {human.wallet}
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Biography */}
                            <Card className="border border-slate-200 shadow-sm rounded-3xl bg-white">
                                <CardHeader>
                                    <CardTitle className="text-sm font-bold uppercase tracking-wider text-slate-500">Public Biography</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-slate-700 text-base leading-relaxed">
                                        {human.bio}
                                    </p>
                                    <div className="mt-6 pt-6 border-t border-slate-100">
                                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Linked Accounts</h4>
                                        <div className="flex gap-2">
                                            <Badge variant="secondary" className="bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg px-3 py-1 font-medium cursor-pointer">X / Twitter</Badge>
                                            <Badge variant="secondary" className="bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg px-3 py-1 font-medium cursor-pointer">GitHub</Badge>
                                            <Badge variant="secondary" className="bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg px-3 py-1 font-medium cursor-pointer">ENS</Badge>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                    </div>
                </div>
            </main>
        </div>
    );
}
