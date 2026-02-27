import { Share2, CheckCircle, ShieldCheck, Activity, ArrowLeft, Lock, ArrowRight, UserCircle, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

const SelfLogo = ({ className = "w-6 h-6" }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
        <path fillRule="evenodd" clipRule="evenodd" d="M14.545 4H7.273L5 8h7.273L14.545 4zM9.455 20h7.272l2.273-4H11.727L9.455 20z" fill="currentColor" />
        <path d="M5 16h7.273l2.272-4H7.273L5 16z" fill="#00C8A0" />
        <path d="M19 8H11.727l-2.272 4H16.727L19 8z" fill="#000000" className="dark:fill-white" />
    </svg>
);

const XLogo = ({ className = "w-5 h-5" }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
);

const DiscordLogo = ({ className = "w-5 h-5" }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2498-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8745-.6177-1.2498a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z" />
    </svg>
);

const user = {
    name: "user_1931.eth",
    image: "https://api.dicebear.com/7.x/pixel-art/svg?seed=user_1931",
    wallet: "0x3fC...8a4C",
};

export default function DashboardPage() {
    return (
        <div className="min-h-screen bg-[#fafafa] text-slate-900 font-sans">
            {/* Navigation */}
            <nav className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white/95 backdrop-blur-xl transition-all">
                <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2 font-heading font-bold text-2xl tracking-tighter hover:opacity-80 transition-opacity text-black">
                        <SelfLogo className="w-8 h-8 text-black" />
                        Self
                    </Link>
                    <div className="flex items-center gap-4">
                        <Button variant="outline" className="hidden sm:flex rounded-xl font-medium border-slate-200 shadow-sm hover:bg-slate-50">
                            <Settings className="w-4 h-4 mr-2" /> Preferences
                        </Button>
                        <Button className="bg-slate-100 hover:bg-slate-200 text-slate-900 rounded-xl shadow-sm font-semibold transition-all">
                            {user.wallet}
                        </Button>
                    </div>
                </div>
            </nav>

            <main className="container mx-auto px-6 py-12 max-w-5xl">
                <div className="mb-10 text-center md:text-left flex flex-col md:flex-row items-center gap-6 border-b border-slate-200 pb-10">
                    <Avatar className="w-24 h-24 !rounded-3xl border-4 border-white shadow-md bg-slate-50">
                        <AvatarImage src={user.image} alt={user.name} className="object-contain p-1 rendering-pixelated !rounded-3xl" />
                        <AvatarFallback className="bg-slate-100 text-slate-500 text-3xl font-bold !rounded-3xl">{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                        <h1 className="text-3xl font-heading tracking-tight text-slate-900 mb-2">Welcome, {user.name}</h1>
                        <p className="text-slate-500">Your decentralized identity dashboard. Link accounts and verify yourself to build your trust score.</p>
                    </div>
                    <div className="text-center md:text-right bg-white p-4 rounded-2xl border border-slate-200 shadow-sm min-w-[150px]">
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Trust Score</p>
                        <p className="text-3xl font-extrabold text-indigo-600">12%</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-2 space-y-6">
                        <h2 className="text-xl font-heading font-bold text-slate-900 mb-4">Link Accounts & Credentials</h2>

                        <Card className="border border-slate-200 shadow-sm rounded-3xl bg-white overflow-hidden group hover:border-indigo-200 transition-colors">
                            <CardContent className="p-6 flex items-center justify-between sm:flex-row flex-col gap-4 text-center sm:text-left">
                                <div className="flex items-center gap-4 flex-col sm:flex-row">
                                    <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center">
                                        <XLogo className="w-6 h-6 text-black" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg text-slate-900">X (Twitter)</h3>
                                        <p className="text-sm text-slate-500">Verify your X handle using a zero-knowledge proof.</p>
                                    </div>
                                </div>
                                <Button className="rounded-xl px-6 bg-slate-900 text-white hover:bg-slate-800 shrink-0">
                                    Connect
                                </Button>
                            </CardContent>
                        </Card>

                        <Card className="border border-slate-200 shadow-sm rounded-3xl bg-white overflow-hidden group hover:border-indigo-200 transition-colors">
                            <CardContent className="p-6 flex items-center justify-between sm:flex-row flex-col gap-4 text-center sm:text-left">
                                <div className="flex items-center gap-4 flex-col sm:flex-row">
                                    <div className="w-12 h-12 rounded-2xl bg-[#5865F2]/10 border border-[#5865F2]/20 flex items-center justify-center">
                                        <DiscordLogo className="w-6 h-6 text-[#5865F2]" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg text-slate-900">Discord</h3>
                                        <p className="text-sm text-slate-500">Link your Discord identity to join token-gated servers.</p>
                                    </div>
                                </div>
                                <Button className="rounded-xl px-6 bg-slate-900 text-white hover:bg-slate-800 shrink-0">
                                    Connect
                                </Button>
                            </CardContent>
                        </Card>

                        <Card className="border border-indigo-100 shadow-sm rounded-3xl bg-gradient-to-r from-indigo-50 to-white overflow-hidden relative">
                            <div className="absolute top-0 left-0 w-2 h-full bg-primary/20"></div>
                            <CardContent className="p-6 flex items-center justify-between sm:flex-row flex-col gap-4 text-center sm:text-left">
                                <div className="flex items-center gap-4 flex-col sm:flex-row">
                                    <div className="w-12 h-12 rounded-2xl bg-white border border-indigo-100 shadow-sm flex items-center justify-center">
                                        <ShieldCheck className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg text-slate-900">Government ID</h3>
                                        <p className="text-sm text-slate-600">Privately verify your humanity. PII never leaves your device.</p>
                                    </div>
                                </div>
                                <Button className="rounded-xl px-6 bg-primary text-white hover:bg-primary/90 shrink-0 shadow-sm border border-primary/20">
                                    Start ZK Proof
                                </Button>
                            </CardContent>
                        </Card>
                    </div>

                    <div className="space-y-6">
                        <Card className="border border-slate-200 shadow-sm rounded-3xl bg-white">
                            <CardHeader className="pb-4 border-b border-slate-100">
                                <CardTitle className="text-sm font-heading uppercase tracking-wider text-slate-900 flex items-center gap-2">
                                    <Activity className="w-4 h-4 text-primary" /> Next Steps
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-6 space-y-4">
                                <div className="flex items-start gap-3">
                                    <div className="w-6 h-6 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center shrink-0 mt-0.5">
                                        <CheckCircle className="w-3.5 h-3.5 text-primary" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-900 text-sm">Connect Wallet</p>
                                        <p className="text-xs text-slate-500 mt-1">Completed</p>
                                    </div>
                                </div>
                                <div className="w-px h-4 bg-slate-200 ml-3"></div>
                                <div className="flex items-start gap-3 opacity-60">
                                    <div className="w-6 h-6 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0 mt-0.5">
                                        <span className="w-2 h-2 rounded-full bg-slate-300"></span>
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-900 text-sm">Verify Social Identity</p>
                                        <p className="text-xs text-slate-500 mt-1">Link at least one social account to begin building trust.</p>
                                    </div>
                                </div>
                                <div className="w-px h-4 bg-slate-200 ml-3"></div>
                                <div className="flex items-start gap-3 opacity-60">
                                    <div className="w-6 h-6 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0 mt-0.5">
                                        <Lock className="w-3.5 h-3.5 text-slate-400" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-900 text-sm">Claim Human Badge</p>
                                        <p className="text-xs text-slate-500 mt-1">Unlock this badge by completing the Govt ID verification.</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </main>
        </div>
    );
}
