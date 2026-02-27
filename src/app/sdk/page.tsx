"use client";

import { CheckCircle, Code2, Globe, Server, Terminal, Lock, ChevronRight, Copy, Bot, Shield, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { useState } from "react";

const SelfLogo = ({ className = "w-6 h-6" }: { className?: string }) => (
    <img
        src="https://play-lh.googleusercontent.com/TTS_HaMxf8l_QDm-xmwHgAq8rNhabQ0prLWajAatfCEtm6cE2f9cES-479hOvsSk3q_L"
        alt="Self Protocol Logo"
        className={`${className} rounded bg-white object-contain p-0.5 shadow-sm border border-slate-100/50`}
    />
);

const sdkExamples = {
    react: `import { useSelfDirectory } from '@self/react-sdk';

function LoginButton() {
  const { loginWithSelf, isWaiting, error } = useSelfDirectory();
  
  // Login with Self instantly checks the Human Directory
  // and provisions a session if the user passes Sybil checks
  return (
    <button 
      onClick={() => loginWithSelf({ requireLv: 2 })}
      disabled={isWaiting}
    >
      {isWaiting ? 'Verifying zero-knowledge proof...' : 'Login with Self'}
    </button>
  );
}`,
    node: `import { SelfProtocol } from '@self/node-sdk';

const self = new SelfProtocol(process.env.SELF_API_KEY);

// Query human directory silently
app.post('/claim-grant', async (req, res) => {
  const { walletAddress } = req.body;
  
  // Verify user is in Human Directory directly from backend
  const userRecord = await self.directory.queryHuman(walletAddress);
  
  if (!userRecord || userRecord.trustScore < 95) {
     return res.status(403).json({ error: "Only verified humans can claim grants." });
  }
  
  // Process the grant...
  return res.status(200).json({ status: "Grant Claimed!" });
});`,
    python: `from self_protocolsdk import SelfClient

client = SelfClient(api_key="sk_live_1234")

def verify_ai_agent_auth(agent_id, action_payload):
    """
    OAuth for AI Agents:
    Check who authorized an AI agent in the directory 
    before allowing it to trade on your protocol.
    """
    try:
        agent_record = client.directory.get_agent_provenance(agent_id)
        
        # We ensure the agent was authorized by a verified human
        human_owner = agent_record.authorized_by
        if human_owner.trust_score > 98:
            return execute_action(action_payload)
            
    except Exception as e:
        print(f"Agent Action Denied: Untrusted provenance - {e}")
        return False`
};

export default function SDKDocsPage() {
    const [activeTab, setActiveTab] = useState<'react' | 'node' | 'python'>('react');
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(sdkExamples[activeTab]);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
            {/* Minimal Docs Nav */}
            <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur-xl">
                <div className="container mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-6">
                        <Link href="/" className="flex items-center gap-2 font-heading font-bold text-xl tracking-tighter hover:opacity-80 transition-opacity text-black">
                            <SelfLogo className="w-6 h-6" />
                            Self Developers
                        </Link>
                    </div>
                    <div className="flex items-center gap-4 text-sm font-semibold">
                        <Link href="#" className="hidden sm:block text-slate-500 hover:text-black transition-colors">Documentation</Link>
                        <Link href="#" className="hidden sm:block text-slate-500 hover:text-black transition-colors">API Reference</Link>
                        <Button className="bg-black hover:bg-black/90 text-white rounded-lg px-4 h-9 font-bold tracking-wide transition-all ml-2">
                            Get API Key
                        </Button>
                    </div>
                </div>
            </nav>

            <div className="container mx-auto px-6 py-12 flex flex-col lg:flex-row gap-12 max-w-7xl">
                {/* Sidebar */}
                <aside className="w-full lg:w-64 shrink-0 hidden lg:block">
                    <div className="sticky top-24 space-y-8">
                        <div>
                            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400 mb-4">Human Directory</h4>
                            <ul className="space-y-3 text-sm font-medium text-slate-600">
                                <li className="text-primary font-bold">Directory API</li>
                                <li className="hover:text-black cursor-pointer transition-colors">Login with Self</li>
                                <li className="hover:text-black cursor-pointer transition-colors">Trust Score Query</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400 mb-4">Agentic Economy</h4>
                            <ul className="space-y-3 text-sm font-medium text-slate-600">
                                <li className="hover:text-black cursor-pointer transition-colors">Agent Provenance</li>
                                <li className="hover:text-black cursor-pointer transition-colors">OAuth for AI Agents</li>
                                <li className="hover:text-black cursor-pointer transition-colors">SelfClaw Integration</li>
                            </ul>
                        </div>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 max-w-3xl">
                    <div className="mb-10">
                        <h1 className="text-4xl font-heading font-bold text-slate-900 tracking-tight mb-4">Human Directory SDK</h1>
                        <p className="text-lg text-slate-600 leading-relaxed mb-6">
                            Tap into the underlying layer of verified humanity. Whether you are enforcing Sybil resistance for a grant program, or tracing the provenance of an AI Agent, integrate directly with the Directory.
                        </p>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm mb-12">
                        <div className="flex border-b border-slate-200 bg-slate-50/50">
                            {[
                                { id: 'react', label: 'Login with Self (React)', icon: <Lock className="w-4 h-4" /> },
                                { id: 'node', label: 'Silent Directory Query (Node)', icon: <Search className="w-4 h-4" /> },
                                { id: 'python', label: 'OAuth for AI Agents (Python)', icon: <Bot className="w-4 h-4" /> }
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id as any)}
                                    className={`flex flex-1 items-center justify-center gap-2 px-4 py-3 text-xs sm:text-sm font-bold border-r border-slate-200 last:border-r-0 transition-colors ${activeTab === tab.id ? 'bg-white text-primary border-b-2 border-b-primary' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'}`}
                                >
                                    {tab.icon} <span className="hidden sm:inline">{tab.label}</span>
                                </button>
                            ))}
                        </div>
                        <div className="relative group">
                            <pre className="p-6 overflow-x-auto text-sm font-mono text-slate-800 bg-slate-50/50">
                                <code>{sdkExamples[activeTab]}</code>
                            </pre>
                            <Button
                                variant="outline"
                                size="sm"
                                className="absolute top-4 right-4 bg-white opacity-0 group-hover:opacity-100 transition-opacity text-slate-600 border-slate-200"
                                onClick={handleCopy}
                            >
                                {copied ? <CheckCircle className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                            </Button>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <h2 className="text-2xl font-heading font-bold text-slate-900 border-b border-slate-200 pb-2 mb-6">Integration Scenarios</h2>

                        <Card className="border border-slate-200 shadow-sm rounded-2xl hover:border-indigo-200 transition-colors bg-white">
                            <CardContent className="p-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center shrink-0">
                                        <Bot className="w-5 h-5 text-indigo-600" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg text-slate-900 mb-1">OAuth for AI Agents (Agentic Economy)</h3>
                                        <p className="text-slate-600 text-sm leading-relaxed mb-3">The unsolved problem in the agentic economy is provenance: who authorized this agent, and can I trust it? Query the Human Directory to trace the cryptographic chain: verified human → authorized agent → trusted action.</p>
                                        <Link href="#" className="text-sm font-bold text-primary flex items-center hover:opacity-80">
                                            Read the guide <ChevronRight className="w-4 h-4 ml-1" />
                                        </Link>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="border border-slate-200 shadow-sm rounded-2xl hover:border-indigo-200 transition-colors bg-white">
                            <CardContent className="p-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0">
                                        <Shield className="w-5 h-5 text-emerald-600" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg text-slate-900 mb-1">Silent Directory Polling & Login</h3>
                                        <p className="text-slate-600 text-sm leading-relaxed mb-3">Provide a simple "Login with Self" flow over building redundant bot-protection. Check if a user meets criteria for DAO governance or yield rate bumps silently on the backend without interrupting UX.</p>
                                        <Link href="#" className="text-sm font-bold text-emerald-600 flex items-center hover:opacity-80">
                                            Read the guide <ChevronRight className="w-4 h-4 ml-1" />
                                        </Link>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                </main>
            </div>
        </div>
    );
}
