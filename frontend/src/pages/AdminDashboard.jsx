import { useState, useEffect } from 'react';
import axios from 'axios';
import { Users, Filter, CheckCircle, XCircle, Clock, Search, ChevronRight, FileCheck, Layers } from 'lucide-react';

export default function AdminDashboard() {
    const [allApplications, setAllApplications] = useState([]);
    const [applications, setApplications] = useState([]);
    const [statusFilter, setStatusFilter] = useState('ALL');
    const [loading, setLoading] = useState(true);
    const [selectedApp, setSelectedApp] = useState(null);
    const [actionComment, setActionComment] = useState('');
    const [actionLoading, setActionLoading] = useState(false);

    const fetchApplications = async () => {
        setLoading(true);
        try {
            // Fetch all to calculate stats on frontend for MVP
            const response = await axios.get('http://localhost:8088/api/admin/kyc');
            setAllApplications(response.data);
            filterData(response.data, statusFilter);
        } catch (error) {
            console.error("Failed to fetch applications", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchApplications();
    }, []);

    useEffect(() => {
        filterData(allApplications, statusFilter);
    }, [statusFilter]);

    const filterData = (data, filter) => {
        if (filter === 'ALL') {
            setApplications(data);
        } else {
            setApplications(data.filter(app => app.status === filter));
        }
    };

    const handleStatusUpdate = async (status) => {
        if (!selectedApp) return;
        setActionLoading(true);
        try {
            await axios.post(`http://localhost:8088/api/admin/kyc/${selectedApp.id}/status`, {
                status,
                adminComments: actionComment
            });
            setSelectedApp(null);
            setActionComment('');
            fetchApplications();
        } catch (error) {
            console.error("Failed to update status", error);
        } finally {
            setActionLoading(false);
        }
    };

    const stats = [
        { id: 'ALL', label: 'No. of users', count: allApplications.length, icon: Users, color: 'text-brand-600', bg: 'bg-brand-50', border: 'border-brand-200 ring-brand-500' },
        { id: 'PENDING', label: 'Process KYC', count: allApplications.filter(a => a.status === 'PENDING').length, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200 ring-amber-500' },
        { id: 'REJECTED', label: 'Rejection Count', count: allApplications.filter(a => a.status === 'REJECTED').length, icon: XCircle, color: 'text-rose-600', bg: 'bg-rose-50', border: 'border-rose-200 ring-rose-500' },
        { id: 'APPROVED', label: 'Approved Count', count: allApplications.filter(a => a.status === 'APPROVED').length, icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200 ring-emerald-500' },
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                    Welcome, Admin
                </h1>
                <p className="text-slate-500 text-sm mt-1">Manage and review KYC applications</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    const isActive = statusFilter === stat.id;
                    return (
                        <div 
                            key={stat.id}
                            onClick={() => setStatusFilter(stat.id)}
                            className={`card-premium p-4 md:p-6 cursor-pointer transition-all hover:-translate-y-1 ${isActive ? `ring-2 shadow-md ${stat.border}` : 'ring-1 ring-slate-200 hover:ring-brand-300'}`}
                        >
                            <div className="flex items-center justify-between mb-4">
                                <div className={`p-2 rounded-lg ${stat.bg} ${stat.color}`}>
                                    <Icon size={24} />
                                </div>
                                <span className={`text-2xl md:text-3xl font-bold ${stat.color}`}>{stat.count}</span>
                            </div>
                            <p className="text-sm font-medium text-slate-600">{stat.label}</p>
                        </div>
                    );
                })}
            </div>

            <div className="grid lg:grid-cols-3 gap-8 relative items-start">
                <div className="lg:col-span-2 space-y-4">
                    {loading ? (
                        <div className="card-premium p-12 flex justify-center text-slate-400">
                            <Clock className="animate-spin h-8 w-8" />
                        </div>
                    ) : applications.length === 0 ? (
                        <div className="card-premium p-12 text-center text-slate-500">
                            <Search className="h-12 w-12 mx-auto mb-4 text-slate-300" />
                            <p className="text-lg font-medium">No applications found</p>
                            <p className="text-sm">Try changing your filters.</p>
                        </div>
                    ) : (
                        applications.map((app) => (
                            <div
                                key={app.id}
                                className={`card-premium p-5 flex items-center justify-between cursor-pointer transition-all border-l-4 ${selectedApp?.id === app.id ? 'ring-2 ring-brand-500/50 scale-[1.01]' : 'hover:border-slate-300'
                                    } ${app.status === 'PENDING' ? 'border-l-amber-400'
                                        : app.status === 'APPROVED' ? 'border-l-emerald-500'
                                            : 'border-l-rose-500'
                                    }`}
                                onClick={() => setSelectedApp(app)}
                            >
                                <div>
                                    <h3 className="text-lg font-semibold text-slate-900 mb-1">{app.firstName} {app.lastName}</h3>
                                    <div className="flex gap-4 text-xs font-medium text-slate-500">
                                        <span className="font-mono bg-slate-100 px-2 py-0.5 rounded">{app.kycType}</span>
                                        <span>•</span>
                                        <span>Submitted: {new Date(app.submittedAt).toLocaleDateString()}</span>
                                    </div>
                                </div>
                                <div className="flex flex-col items-end gap-2">
                                    <span className={
                                        app.status === 'PENDING' ? 'badge-pending'
                                            : app.status === 'APPROVED' ? 'badge-approved'
                                                : 'badge-rejected'
                                    }>
                                        {app.status}
                                    </span>
                                    <ChevronRight size={16} className="text-slate-400" />
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div className="lg:col-span-1 lg:sticky lg:top-24">
                    {selectedApp ? (
                        <div className="card-premium flex flex-col h-full bg-white shadow-xl isolate">
                            <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                                <h2 className="text-lg font-bold text-slate-900">Application Details</h2>
                                <div className="mt-2 text-sm text-slate-500 flex justify-between">
                                    <span>Status:</span>
                                    <span className="font-bold text-slate-900">{selectedApp.status}</span>
                                </div>
                            </div>

                            <div className="p-6 space-y-5 flex-1 overflow-y-auto">
                                <div>
                                    <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-1">Type</p>
                                    <p className="font-medium text-brand-700 bg-brand-50 px-2.5 py-1 rounded-md inline-block">{selectedApp.kycType}</p>
                                </div>
                                <div>
                                    <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-1">Full Name</p>
                                    <p className="font-medium text-slate-900">{selectedApp.firstName} {selectedApp.lastName}</p>
                                </div>
                                <div>
                                    <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-1">Date of Birth</p>
                                    <p className="font-medium text-slate-900">{selectedApp.dateOfBirth}</p>
                                </div>
                                <div>
                                    <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-1">Government ID</p>
                                    <p className="font-mono text-slate-900 bg-slate-100 p-2 rounded inline-block text-sm">{selectedApp.documentId}</p>
                                </div>
                                <div>
                                    <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-1">Address</p>
                                    <p className="text-slate-900">{selectedApp.address}</p>
                                </div>

                                {(selectedApp.status === 'REJECTED' || selectedApp.status === 'APPROVED') && selectedApp.adminComments && (
                                    <div className="pt-4 border-t border-slate-100 mt-4">
                                        <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-1">Review Details</p>
                                        <p className={`text-sm font-medium italic p-3 rounded-lg border ${selectedApp.status === 'REJECTED' ? 'bg-rose-50 border-rose-100 text-rose-800' : 'bg-emerald-50 border-emerald-100 text-emerald-800'}`}>
                                            "{selectedApp.adminComments}"
                                        </p>
                                    </div>
                                )}
                            </div>

                            {selectedApp.status === 'PENDING' && (
                                <div className="p-6 bg-slate-50 border-t border-slate-100">
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Review Comment (Required for Rejection)</label>
                                    <textarea
                                        value={actionComment}
                                        onChange={(e) => setActionComment(e.target.value)}
                                        className="w-full text-sm rounded-lg border-slate-300 shadow-sm focus:border-brand-500 focus:ring-brand-500 p-3 resize-none mb-4"
                                        rows="2"
                                        placeholder="Provide reason for approval or rejection..."
                                    ></textarea>
                                    <div className="flex gap-3">
                                        <button
                                            onClick={() => handleStatusUpdate('APPROVED')}
                                            disabled={actionLoading}
                                            className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2 rounded-lg transition-colors shadow-sm disabled:opacity-50"
                                        >
                                            Approve
                                        </button>
                                        <button
                                            onClick={() => handleStatusUpdate('REJECTED')}
                                            disabled={actionLoading || !actionComment.trim()}
                                            className="flex-1 bg-rose-600 hover:bg-rose-700 text-white font-medium py-2 rounded-lg transition-colors shadow-sm disabled:opacity-50"
                                        >
                                            Reject
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="card-premium p-12 text-center text-slate-500 h-64 flex flex-col items-center justify-center bg-slate-50/50 border-dashed border-2">
                            <FileCheck size={48} className="text-slate-200 mb-4" />
                            <p className="text-base font-medium">Select an application</p>
                            <p className="text-sm">Click on any card to view its full details and take action.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
