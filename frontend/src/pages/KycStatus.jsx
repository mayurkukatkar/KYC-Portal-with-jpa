import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { Search, Loader2, CheckCircle, XCircle, Clock } from 'lucide-react';

export default function KycStatus() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [searchType, setSearchType] = useState('application'); // 'application' or 'user'
    const [searchValue, setSearchValue] = useState(searchParams.get('id') || '');
    const [application, setApplication] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const fetchStatus = async (type, value) => {
        if (!value) return;
        setLoading(true);
        setError('');
        setApplication(null);

        try {
            const endpoint = type === 'application'
                ? `http://localhost:8088/api/kyc/status/id/${value}`
                : `http://localhost:8088/api/kyc/status`;

            const response = await axios.get(endpoint);
            setApplication(response.data);
            if (type === 'application') setSearchParams({ id: value });
            else setSearchParams({});
        } catch (err) {
            setError(err.response?.status === 404 ? 'Application not found' : 'Failed to fetch status');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const defaultId = searchParams.get('id');

        if (defaultId) {
            setSearchType('application');
            fetchStatus('application', defaultId);
        } else {
            setSearchType('user');
            fetchStatus('user', 'me'); // Value is ignored for user type
        }
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        fetchStatus(searchType, searchValue);
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'APPROVED': return <span className="badge-approved inline-flex items-center gap-1 px-3 py-1 text-sm"><CheckCircle size={14} /> Approved</span>;
            case 'REJECTED': return <span className="badge-rejected inline-flex items-center gap-1 px-3 py-1 text-sm"><XCircle size={14} /> Rejected</span>;
            default: return <span className="badge-pending inline-flex items-center gap-1 px-3 py-1 text-sm"><Clock size={14} /> Pending Review</span>;
        }
    };

    return (
        <div className="max-w-3xl mx-auto px-4 py-12">
            <div className="mb-10 text-center">
                <h1 className="text-3xl font-bold text-slate-900 mb-3">Check Application Status</h1>
                <p className="text-slate-600">Track the progress of your identity verification review.</p>
            </div>

            <div className="card-premium p-6 mb-8 bg-white/60 backdrop-blur-sm border-brand-100">
                <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4">
                    <select
                        className="input-field sm:max-w-xs focus:ring-brand-500"
                        value={searchType}
                        onChange={(e) => setSearchType(e.target.value)}
                    >
                        <option value="application">Application ID</option>
                        <option value="user">User ID</option>
                    </select>
                    <div className="flex-1 relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                            <Search size={18} />
                        </div>
                        <input
                            type="text"
                            value={searchValue}
                            onChange={(e) => setSearchValue(e.target.value)}
                            disabled={searchType === 'user'}
                            className="input-field pl-10 h-full py-2.5"
                            placeholder={searchType === 'application' ? 'Enter your Application ID...' : 'Checking your status automatically...'}
                            required={searchType === 'application'}
                        />
                    </div>
                    <button type="submit" className="btn-primary flex-shrink-0" disabled={loading}>
                        {loading ? <Loader2 className="animate-spin" size={20} /> : 'Check Status'}
                    </button>
                </form>
            </div>

            {error && (
                <div className="p-4 bg-rose-50 text-rose-800 rounded-xl border border-rose-200 text-center text-sm font-medium">
                    {error}
                </div>
            )}

            {application && (
                <div className="card-premium bg-white shadow-xl animate-in slide-in-from-bottom-4 duration-500 fade-in">
                    <div className="p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100">
                        <div>
                            <p className="text-sm text-slate-500 font-medium mb-1">Application ID: <span className="font-mono text-slate-700">{application.id}</span></p>
                            <h2 className="text-2xl font-bold tracking-tight text-slate-900">{application.firstName} {application.lastName}</h2>
                        </div>
                        <div>
                            {getStatusBadge(application.status)}
                        </div>
                    </div>

                    <div className="p-6 sm:p-8 grid sm:grid-cols-2 gap-y-6 gap-x-12">
                        <div>
                            <p className="text-sm font-medium text-slate-400 mb-1 tracking-wide uppercase">Submitted On</p>
                            <p className="text-slate-900 font-medium">{new Date(application.submittedAt).toLocaleDateString()}</p>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-slate-400 mb-1 tracking-wide uppercase">Last Updated</p>
                            <p className="text-slate-900">{application.reviewedAt ? new Date(application.reviewedAt).toLocaleDateString() : 'Pending'}</p>
                        </div>
                        <div className="col-span-1 sm:col-span-2">
                            <p className="text-sm font-medium text-slate-400 mb-1 tracking-wide uppercase">Address</p>
                            <p className="text-slate-900 font-medium">{application.address}</p>
                        </div>

                        {application.adminComments && (
                            <div className="col-span-1 sm:col-span-2 pt-4 mt-2 border-t border-slate-100">
                                <p className="text-sm font-medium text-slate-500 mb-2">Message from Reviewer:</p>
                                <div className="p-4 bg-slate-50 rounded-lg text-slate-700 font-medium border border-slate-200 shadow-inner">
                                    "{application.adminComments}"
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
