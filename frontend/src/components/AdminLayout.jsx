import { Outlet, Link, useLocation } from 'react-router-dom';
import { ShieldCheck, Home, LayoutDashboard, User as UserIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AdminLayout() {
    const location = useLocation();
    const { logout } = useAuth();

    const navLinks = [
        { name: 'Home', path: '/admin/home', icon: Home },
        { name: 'Main Dashboard', path: '/admin', icon: LayoutDashboard },
        { name: 'Profile', path: '/admin/profile', icon: UserIcon },
    ];

    return (
        <div className="min-h-screen flex flex-col">
            <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                        <Link to="/admin" className="flex items-center gap-2 group">
                            <div className="bg-brand-500 text-white p-2 rounded-xl shadow-sm">
                                <ShieldCheck size={24} strokeWidth={2.5} />
                            </div>
                            <span className="font-bold text-xl tracking-tight text-white group-hover:text-brand-400 transition-colors">
                                AdminPortal
                            </span>
                        </Link>

                        <nav className="hidden md:flex gap-1 items-center">
                            {navLinks.map((link) => {
                                const Icon = link.icon;
                                const isActive = location.pathname === link.path || (location.pathname.startsWith(link.path) && link.path !== '/admin/home' && link.path !== '/admin');
                                return (
                                    <Link
                                        key={link.name}
                                        to={link.path}
                                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${isActive
                                            ? 'bg-slate-800 text-brand-400'
                                            : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                                            }`}
                                    >
                                        <Icon size={18} className={isActive ? 'text-brand-400' : 'text-slate-400'} />
                                        {link.name}
                                    </Link>
                                );
                            })}

                            <div className="h-6 w-px bg-slate-700 mx-2"></div>

                            <button
                                onClick={logout}
                                className="text-sm font-medium text-slate-300 hover:text-rose-400 px-4 py-2 rounded-lg hover:bg-slate-800 transition-all font-bold"
                            >
                                Logout
                            </button>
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
        </div>
    );
}
