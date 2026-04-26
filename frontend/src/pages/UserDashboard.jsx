import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { FileText, Clock, CheckCircle, XCircle, AlertTriangle, RefreshCcw, Trash2 } from 'lucide-react';

export default function UserDashboard() {
    const { user } = useAuth();
    const [kyc, setKyc] = useState(null);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(false);
    const navigate = useNavigate();

    const fetchStatus = async () => {
        try {
            const response = await axios.get('http://localhost:8088/api/kyc/status');
            setKyc(response.data);
        } catch (error) {
            setKyc(null); // No KYC found
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStatus();
    }, []);

    const handleWithdraw = async () => {
        if (!confirm("Are you sure you want to withdraw your application? This action cannot be undone.")) return;
        setActionLoading(true);
        try {
            await axios.delete('http://localhost:8088/api/kyc/withdraw');
            setKyc(null);
        } catch (error) {
            alert("Failed to withdraw application.");
        } finally {
            setActionLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-8 flex justify-center items-center min-h-[50vh]">
                <Clock className="animate-spin text-brand-500 w-8 h-8" />
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900 mb-2">Welcome, {user?.username}</h1>
                <p className="text-slate-600">Track and manage your verification status here.</p>
            </div>

            {!kyc ? (
                <div className="card-premium p-12 text-center max-w-2xl mx-auto mt-12 bg-white">
                    <div className="w-16 h-16 bg-brand-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-brand-600">
                        <FileText size={32} />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-4">You have not submitted a KYC application yet.</h2>
                    <p className="text-slate-600 mb-8 max-w-md mx-auto leading-relaxed">
                        To access full features of TrustPortal, you need to verify your identity. 
                        The process is quick and completely secure.
                    </p>
                    <Link to="/user/submit" className="btn-primary inline-flex items-center gap-2">
                        File KYC Application
                    </Link>
                </div>
            ) : (
                <div className="max-w-3xl">
                    <div className="card-premium overflow-hidden">
                        <div className={`p-8 ${kyc.status === 'PENDING' ? 'bg-amber-50' : kyc.status === 'APPROVED' ? 'bg-emerald-50' : 'bg-rose-50'}`}>
                            <div className="flex items-center gap-4">
                                {kyc.status === 'PENDING' ? <Clock size={40} className="text-amber-500" /> :
                                 kyc.status === 'APPROVED' ? <CheckCircle size={40} className="text-emerald-500" /> :
                                 <XCircle size={40} className="text-rose-500" />}
                                
                                <div>
                                    <h2 className="text-2xl font-bold text-slate-900">
                                        {kyc.status === 'PENDING' ? 'Review in Progress' :
                                         kyc.status === 'APPROVED' ? 'Verification Successful' :
                                         'Application Rejected'}
                                    </h2>
                                    <p className={`mt-1 font-medium ${kyc.status === 'PENDING' ? 'text-amber-700' : kyc.status === 'APPROVED' ? 'text-emerald-700' : 'text-rose-700'}`}>
                                        Status: {kyc.status}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="p-8 border-t border-slate-100">
                            <h3 className="text-lg font-bold text-slate-900 mb-4">Application Summary</h3>
                            <div className="grid grid-cols-2 gap-y-4 text-sm">
                                <div>
                                    <p className="text-slate-500 uppercase tracking-wider text-xs font-semibold">Type</p>
                                    <p className="font-medium text-slate-900">{kyc.kycType}</p>
                                </div>
                                <div>
                                    <p className="text-slate-500 uppercase tracking-wider text-xs font-semibold">Submitted On</p>
                                    <p className="font-medium text-slate-900">{new Date(kyc.submittedAt).toLocaleDateString()}</p>
                                </div>
                                <div>
                                    <p className="text-slate-500 uppercase tracking-wider text-xs font-semibold">Name</p>
                                    <p className="font-medium text-slate-900">{kyc.firstName} {kyc.lastName}</p>
                                </div>
                                <div>
                                    <p className="text-slate-500 uppercase tracking-wider text-xs font-semibold">ID Number</p>
                                    <p className="font-mono text-slate-900">{kyc.documentId}</p>
                                </div>
                            </div>

                            {kyc.status === 'REJECTED' && (
                                <div className="mt-8 p-4 bg-rose-50/50 border border-rose-100 rounded-lg">
                                    <div className="flex items-start gap-3">
                                        <AlertTriangle size={20} className="text-rose-600 mt-0.5" />
                                        <div>
                                            <h4 className="font-semibold text-rose-900">Reason for Rejection</h4>
                                            <p className="text-rose-700 text-sm mt-1">{kyc.adminComments}</p>
                                        </div>
                                    </div>
                                    <div className="mt-6 flex flex-col sm:flex-row gap-3">
                                        <Link to="/user/update" className="btn-primary flex-1 flex justify-center items-center gap-2">
                                            <RefreshCcw size={18} /> Update & Resubmit
                                        </Link>
                                        <button 
                                            onClick={handleWithdraw}
                                            disabled={actionLoading}
                                            className="px-4 py-2 bg-white text-rose-600 border border-rose-200 hover:bg-rose-50 rounded-lg font-medium transition-colors flex justify-center items-center gap-2 text-sm disabled:opacity-50"
                                        >
                                            <Trash2 size={18} /> Withdraw
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
