"use client";

import { Search, CheckCircle, ShieldCheck, ArrowRight, Fingerprint, Lock, Globe } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { useState } from "react";

// Mock data
const humans = [
  { id: 1, name: "nftwhale.eth", role: "Product Designer", image: "https://api.dicebear.com/7.x/pixel-art/svg?seed=alex", verified: true, trust: "99.9%" },
  { id: 2, name: "Sarah Chen", role: "Web3 Architect", image: "https://api.dicebear.com/7.x/pixel-art/svg?seed=sarah", verified: true, trust: "99.GN" },
  { id: 3, name: "Jordan Smith", role: "Digital Artist", image: "https://api.dicebear.com/7.x/pixel-art/svg?seed=jordan", verified: true, trust: "98.5%" },
  { id: 4, name: "Elena Rossi", role: "Founder @ Echo", image: "https://api.dicebear.com/7.x/pixel-art/svg?seed=elena", verified: true, trust: "100%" },
  { id: 5, name: "Michael Chang", role: "DeFi Researcher", image: "https://api.dicebear.com/7.x/pixel-art/svg?seed=michael", verified: true, trust: "97.2%" },
  { id: 6, name: "Aisha Patel", role: "ZK Engineer", image: "https://api.dicebear.com/7.x/pixel-art/svg?seed=aisha", verified: true, trust: "99.1%" },
  { id: 7, name: "David Kim", role: "Protocol Lead", image: "https://api.dicebear.com/7.x/pixel-art/svg?seed=david", verified: true, trust: "99.5%" },
  { id: 8, name: "Olivia Frost", role: "DAO Contributor", image: "https://api.dicebear.com/7.x/pixel-art/svg?seed=olivia", verified: true, trust: "96.8%" },
];

const SelfLogo = ({ className = "w-6 h-6" }: { className?: string }) => (
  <img
    src="https://play-lh.googleusercontent.com/TTS_HaMxf8l_QDm-xmwHgAq8rNhabQ0prLWajAatfCEtm6cE2f9cES-479hOvsSk3q_L"
    alt="Self Protocol Logo"
    className={`${className} rounded bg-white object-contain p-0.5 shadow-sm border border-slate-100/50`}
  />
);

export default function Home() {
  const [activeTab, setActiveTab] = useState("all");

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-indigo-100">
      {/* Desktop Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white/95 backdrop-blur-xl transition-all">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2 font-heading font-bold text-2xl tracking-tighter hover:opacity-80 transition-opacity">
              <SelfLogo className="w-8 h-8" />
              Self
            </Link>
            <div className="hidden md:flex items-center gap-6 text-sm font-bold text-slate-500 border-l border-slate-200 pl-6 h-6">
              <Link href="/sdk" className="hover:text-black transition-colors flex items-center gap-1.5">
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

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-16 lg:pt-28 lg:pb-24 bg-[#fafafa]">
        <div className="container mx-auto px-6 text-center max-w-4xl">
          <Badge className="bg-white text-slate-600 hover:bg-slate-50 border-slate-200 mb-8 px-4 py-1.5 text-xs font-bold rounded-full inline-flex items-center gap-2 cursor-pointer transition-colors shadow-sm uppercase tracking-widest">
            <Globe className="w-3 h-3" /> The Provenance Layer
          </Badge>
          <h1 className="text-5xl lg:text-7xl font-heading tracking-tight text-slate-900 mb-8 leading-[1.05]">
            The <span className="font-heading">AI-Amplified</span> <br /> Sybil Crisis
          </h1>
          <p className="text-lg lg:text-xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            Users need proof-of-personhood that resists AI-generated impersonation while preserving privacy, exactly where Self steps in as the critical infrastructure layer.
          </p>

          <div className="max-w-2xl mx-auto relative group">
            <div className="relative flex items-center bg-white rounded-xl shadow-md border border-slate-200 p-2 focus-within:ring-2 focus-within:ring-black/20 focus-within:border-black transition-all">
              <Search className="text-slate-400 w-5 h-5 ml-3" />
              <Input
                placeholder="Search human identities or NFT wallets..."
                className="border-0 shadow-none focus-visible:ring-0 text-base h-12 px-4 placeholder:text-slate-400 flex-1 font-medium"
              />
              <Button className="bg-black hover:bg-black/80 text-white rounded-lg px-8 h-12 font-bold tracking-wide">
                Search
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Directory Section */}
      <section className="container mx-auto px-6 pb-24 border-t border-slate-100 pt-16">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-12 gap-6">
          <h2 className="text-3xl font-heading tracking-tight text-slate-900">Verified Web3 Identities</h2>
          <div className="flex gap-2 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0 scrollbar-hide">
            {['All Humans', 'Recently Verified', 'Most Active', 'Highest Trust'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab.toLowerCase())}
                className={`px-5 py-2.5 rounded-lg text-sm font-bold whitespace-nowrap transition-all border ${activeTab === tab.toLowerCase()
                  ? 'bg-black text-white border-black shadow-md'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-black hover:text-black'
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {humans.map((human) => (
            <Link href={`/profile/${human.id}`} key={human.id}>
              <Card className="border border-slate-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 overflow-hidden group bg-white rounded-xl cursor-pointer">
                <CardContent className="p-3.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="relative shrink-0">
                      <Avatar className="w-12 h-12 !rounded-xl border border-indigo-50 shadow-sm bg-indigo-50/60">
                        <AvatarImage src={human.image} alt={human.name} className="object-contain p-0.5 rendering-pixelated !rounded-xl" />
                        <AvatarFallback className="bg-indigo-50 text-indigo-900 font-bold !rounded-xl text-xs">{human.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      {human.verified && (
                        <div className="absolute -bottom-1 -right-1 z-10 bg-white rounded-full">
                          <SelfLogo className="w-4 h-4" />
                        </div>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <h3 className="font-heading font-bold text-sm text-slate-900 tracking-tight truncate group-hover:text-primary transition-colors">
                          {human.name}
                        </h3>
                      </div>
                      <p className="text-[11px] font-medium text-slate-500 truncate">{human.role}</p>
                    </div>
                  </div>

                  <div className="flex flex-col items-end shrink-0 gap-1.5">
                    <Badge variant="outline" className="bg-green-50/50 text-green-700 border-green-200 font-mono text-[9px] tracking-tight rounded-sm px-1.5 font-bold leading-none py-0.5">
                      {human.trust}
                    </Badge>
                    <div className="flex items-center gap-1 text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                      Verified <Lock className="w-2.5 h-2.5" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Button variant="outline" className="rounded-lg px-8 h-12 font-bold tracking-wide border-slate-200 text-slate-900 hover:bg-slate-50">
            Load More Verified Humans
          </Button>
        </div>
      </section>

      {/* Footer minimal */}
      <footer className="border-t border-slate-100 bg-white py-12">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 font-heading font-bold text-xl tracking-tighter hover:opacity-80 transition-opacity text-black">
            <SelfLogo className="w-6 h-6 text-black" />
            Self
          </div>
          <p className="text-slate-500 text-sm font-medium">© 2026 Self Protocol. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
