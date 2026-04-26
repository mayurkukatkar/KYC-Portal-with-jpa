import { Link } from 'react-router-dom';
import { Shield, ArrowRight, FileCheck, Lock, Zap } from 'lucide-react';

export default function Home() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 text-brand-700 text-sm font-medium mb-8 border border-brand-100">
                    <Shield size={16} /> Secure Identity Verification
                </div>
                <h1 className="text-5xl font-extrabold text-slate-900 tracking-tight mb-6 leading-tight">
                    Verify your identity <br className="hidden sm:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-brand-700">
                        fast & securely
                    </span>
                </h1>
                <p className="text-lg text-slate-600 mb-10 leading-relaxed max-w-2xl mx-auto">
                    Complete your KYC process in minutes. Our advanced encryption ensures your personal data remains private and protected at all times.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link to="/user/submit" className="btn-primary flex items-center justify-center gap-2 py-3 px-8 text-base">
                        Start Verification <ArrowRight size={18} />
                    </Link>
                    <Link to="/status" className="btn-secondary flex items-center justify-center py-3 px-8 text-base">
                        Check Application Status
                    </Link>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mt-24">
                {[
                    { icon: Zap, title: "Lightning Fast", desc: "Submit your details in under 5 minutes with our intuitive interface." },
                    { icon: Lock, title: "Bank-Grade Security", desc: "Your data is encrypted using military-grade AES-256 protocols." },
                    { icon: FileCheck, title: "Instant Status", desc: "Track your review process in real-time right from your dashboard." }
                ].map((feature, i) => (
                    <div key={i} className="card-premium p-8 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform duration-500 -mt-4 -mr-4 text-brand-600">
                            <feature.icon size={80} />
                        </div>
                        <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center mb-6 z-10 relative">
                            <feature.icon size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-3 relative z-10">{feature.title}</h3>
                        <p className="text-slate-600 leading-relaxed relative z-10">{feature.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
