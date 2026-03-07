import { Outlet, Link, useLocation } from 'react-router-dom';
import { ShieldCheck, Home, FileText, Search, Settings } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Layout() {
    const location = useLocation();
    const { isAuthenticated, isAdmin, logout } = useAuth();

    const navLinks = [
        { name: 'Home', path: '/', icon: Home },
        { name: 'Submit KYC', path: '/submit', icon: FileText },
        { name: 'Check Status', path: '/status', icon: Search },
        { name: 'Admin', path: '/admin', icon: Settings },
    ];

    return (
        <div className="min-h-screen flex flex-col">
            <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                        <Link to="/" className="flex items-center gap-2 group">
                            <div className="bg-brand-500 text-white p-2 rounded-xl group-hover:bg-brand-600 transition-colors shadow-sm">
                                <ShieldCheck size={24} strokeWidth={2.5} />
                            </div>
                            <span className="font-bold text-xl tracking-tight text-slate-900 group-hover:text-brand-600 transition-colors">
                                TrustPortal
                            </span>
                        </Link>

                        <nav className="hidden md:flex gap-1 items-center">
                            {navLinks.map((link) => {
                                // Only show admin link to admins
                                if (link.path === '/admin' && !isAdmin) return null;

                                const Icon = link.icon;
                                const isActive = location.pathname === link.path || (link.path !== '/' && location.pathname.startsWith(link.path));
                                return (
                                    <Link
                                        key={link.path}
                                        to={link.path}
                                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${isActive
                                            ? 'bg-brand-50 text-brand-700'
                                            : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                                            }`}
                                    >
                                        <Icon size={18} className={isActive ? 'text-brand-600' : 'text-slate-400'} />
                                        {link.name}
                                    </Link>
                                );
                            })}

                            <div className="h-6 w-px bg-slate-200 mx-2"></div>

                            {isAuthenticated ? (
                                <button
                                    onClick={logout}
                                    className="text-sm font-medium text-slate-600 hover:text-slate-900 px-4 py-2 rounded-lg hover:bg-slate-50 transition-all"
                                >
                                    Log out
                                </button>
                            ) : (
                                <div className="flex gap-2 ml-2">
                                    <Link to="/login" className="text-sm font-medium text-slate-700 hover:text-slate-900 px-4 py-2 rounded-lg hover:bg-slate-50 transition-all border border-transparent">
                                        Sign In
                                    </Link>
                                    <Link to="/register" className="text-sm font-medium text-white bg-brand-600 hover:bg-brand-700 px-4 py-2 rounded-lg transition-all shadow-sm">
                                        Create Account
                                    </Link>
                                </div>
                            )}
                        </nav>
                    </div>
                </div>
            </header>

            <main className="flex-1 bg-slate-50 relative">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
                <div className="relative">
                    <Outlet />
                </div>
            </main>

            <footer className="bg-white border-t border-slate-200 py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-500 text-sm">
                    &copy; {new Date().getFullYear()} TrustPortal KYC Services. Secure & Verified.
                </div>
            </footer>
        </div>
    );
}
