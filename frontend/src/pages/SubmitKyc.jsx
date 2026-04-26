import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { User, Calendar, MapPin, Hash, CheckCircle, AlertCircle, FileText, ArrowLeft, ArrowRight, CreditCard, Building2, Smartphone } from 'lucide-react';

export default function SubmitKyc({ isUpdate = false }) {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        kycType: '',
        firstName: '',
        lastName: '',
        dateOfBirth: '',
        address: '',
        documentId: '',
    });
    const [status, setStatus] = useState({ type: '', message: '' });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const kycTypes = [
        { id: 'Bank KYC', icon: Building2, desc: 'Verification using Bank Account details' },
        { id: 'Aadhar KYC', icon: User, desc: 'Verification using Aadhar details' },
        { id: 'PAN KYC', icon: CreditCard, desc: 'Verification using PAN Card' },
        { id: 'E-KYC', icon: Smartphone, desc: 'Digital verification process' },
    ];

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleTypeSelect = (typeId) => {
        setFormData({ ...formData, kycType: typeId });
        setStep(2);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus({ type: '', message: '' });

        try {
            if (isUpdate) {
                await axios.put(`http://localhost:8088/api/kyc/update`, formData);
                setStatus({ type: 'success', message: 'Application updated successfully!' });
            } else {
                await axios.post(`http://localhost:8088/api/kyc/submit`, formData);
                setStatus({ type: 'success', message: 'Application submitted successfully!' });
            }
            
            setTimeout(() => {
                navigate(`/user/dashboard`);
            }, 2000);
        } catch (error) {
            const errorMsg = error.response?.data?.message || error.response?.data || 'Failed to process application. Please check your details.';
            setStatus({ type: 'error', message: errorMsg });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-xl mx-auto px-4 py-12">
            <div className="mb-8 text-center">
                <h1 className="text-3xl font-bold text-slate-900 mb-3">{isUpdate ? 'Update KYC Details' : 'Submit KYC Details'}</h1>
                <p className="text-slate-600">Please provide your legal information for verification.</p>
            </div>

            <div className="card-premium p-6 sm:p-8">
                {status.message && (
                    <div className={`p-4 mb-6 rounded-lg flex items-start gap-3 ${status.type === 'success' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-rose-50 text-rose-800 border border-rose-200'}`}>
                        {status.type === 'success' ? <CheckCircle size={20} className="mt-0.5 text-emerald-600" /> : <AlertCircle size={20} className="mt-0.5 text-rose-600" />}
                        <span className="text-sm font-medium">{status.message}</span>
                    </div>
                )}

                {step === 1 ? (
                    <div>
                        <h2 className="text-xl font-semibold mb-4 text-slate-900 text-center">Select Type of KYC</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {kycTypes.map((type) => {
                                const Icon = type.icon;
                                return (
                                    <button
                                        key={type.id}
                                        type="button"
                                        onClick={() => handleTypeSelect(type.id)}
                                        className={`p-4 rounded-xl border-2 text-left transition-all hover:border-brand-400 hover:bg-brand-50 hover:shadow-sm ${formData.kycType === type.id ? 'border-brand-500 bg-brand-50' : 'border-slate-100'}`}
                                    >
                                        <Icon size={28} className="text-brand-600 mb-3" />
                                        <h3 className="font-bold text-slate-900">{type.id}</h3>
                                        <p className="text-xs text-slate-500 mt-1">{type.desc}</p>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="flex items-center gap-3 mb-6 p-4 bg-slate-50 rounded-lg">
                            <button type="button" onClick={() => setStep(1)} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
                                <ArrowLeft size={18} className="text-slate-700" />
                            </button>
                            <div>
                                <p className="text-xs font-semibold text-slate-500 uppercase">Selected KYC Type</p>
                                <p className="font-bold text-slate-900">{formData.kycType}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-5">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">First Name</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                                        <User size={18} />
                                    </div>
                                    <input
                                        type="text"
                                        name="firstName"
                                        value={formData.firstName}
                                        onChange={handleChange}
                                        className="input-field pl-10"
                                        placeholder="John"
                                        required
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Last Name</label>
                                <input
                                    type="text"
                                    name="lastName"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    className="input-field"
                                    placeholder="Doe"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Date of Birth</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                                    <Calendar size={18} />
                                </div>
                                <input
                                    type="date"
                                    name="dateOfBirth"
                                    value={formData.dateOfBirth}
                                    onChange={handleChange}
                                    className="input-field pl-10 text-slate-700"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Address</label>
                            <div className="relative">
                                <div className="absolute top-3 left-3 pointer-events-none text-slate-400">
                                    <MapPin size={18} />
                                </div>
                                <textarea
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    rows="3"
                                    className="input-field pl-10 resize-none"
                                    placeholder="123 Verification St, City, Country"
                                    required
                                ></textarea>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">
                                {formData.kycType.split(' ')[0]} Number
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                                    <Hash size={18} />
                                </div>
                                <input
                                    type="text"
                                    name="documentId"
                                    value={formData.documentId}
                                    onChange={handleChange}
                                    className="input-field pl-10 font-mono tracking-wider"
                                    placeholder={`Enter your ${formData.kycType} number`}
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-primary w-full mt-4 flex items-center justify-center gap-2"
                        >
                            {loading ? (
                                <span className="flex items-center gap-2">
                                    <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Processing...
                                </span>
                            ) : (
                                <span>{isUpdate ? 'Update Application' : 'Securely Submit Application'}</span>
                            )}
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}
