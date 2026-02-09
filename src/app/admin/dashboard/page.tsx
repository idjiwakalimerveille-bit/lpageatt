'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import Image from 'next/image';
import { deleteSeller } from './actions';
import { Search, Filter, X, MapPin, Phone, Mail, Store, Tag, Globe, CheckCircle, XCircle, Trash2, AlertTriangle } from 'lucide-react';

interface Seller {
    id: string;
    first_name: string;
    last_name: string;
    shop_name: string;
    shop_type: string;
    category: string;
    category_other?: string;
    city: string;
    quarter: string;
    location_details?: string;
    phone: string;
    email: string;
    online_platforms?: string[];
    online_handle?: string;
    status: string;
    created_at: string;
}

export default function AdminDashboard() {
    const router = useRouter();
    const [sellers, setSellers] = useState<Seller[]>([]);
    const [loading, setLoading] = useState(true);

    // Filters State
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');

    // Modal State
    const [selectedSeller, setSelectedSeller] = useState<Seller | null>(null);

    // User Role State
    const [userRole, setUserRole] = useState<string | null>(null);

    useEffect(() => {
        const checkAuthAndFetch = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (!session) {
                router.push('/admin/login');
            } else {
                if (session.user.user_metadata?.role) {
                    setUserRole(session.user.user_metadata.role);
                } else {
                    setUserRole(null);
                }
                fetchSellers();
            }
        };

        checkAuthAndFetch();

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            if (session?.user?.user_metadata?.role) {
                setUserRole(session.user.user_metadata.role);
            } else {
                setUserRole(null);
            }
            // Optional: Refetch sellers on user change if needed, but fetching once on mount is usually enough
        });

        return () => subscription.unsubscribe();
    }, [router]);

    const fetchSellers = async () => {
        try {
            const { data, error } = await supabase
                .from('sellers')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            setSellers(data || []);
        } catch (error) {
            console.error('Error fetching sellers:', error);
        } finally {
            setLoading(false);
        }
    };

    // Filter Logic
    const filteredSellers = sellers.filter(seller => {
        const searchLower = searchTerm.toLowerCase();
        const matchesSearch =
            (seller.first_name?.toLowerCase() || '').includes(searchLower) ||
            (seller.last_name?.toLowerCase() || '').includes(searchLower) ||
            (seller.shop_name?.toLowerCase() || '').includes(searchLower);

        const matchesStatus = statusFilter === 'all' || seller.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    const closeModal = () => setSelectedSeller(null);

    // Close modal on escape key
    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') closeModal();
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, []);


    const handleDelete = async (e: React.MouseEvent, id: string) => {
        e.stopPropagation(); // Prevent opening modal
        if (!confirm('Êtes-vous sûr de vouloir supprimer ce vendeur définitivement ? Cette action est irréversible.')) return;

        try {
            const result = await deleteSeller(id);
            if (result.error) {
                alert('Erreur: ' + result.error);
            } else {
                alert('Vendeur supprimé avec succès.');
                // Refresh list
                setSellers(sellers.filter(s => s.id !== id));
                if (selectedSeller?.id === id) closeModal();
            }
        } catch (err) {
            console.error(err);
            alert("Une erreur s'est produite.");
        }
    };

    if (loading) {
        return (
            <div className="flex h-[50vh] items-center justify-center text-gray-500">
                <div className="flex flex-col items-center gap-2">
                    <div className="w-8 h-8 rounded-full border-2 border-primary-500 border-t-transparent animate-spin"></div>
                    <span>Chargement...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6">

            {/* Header & Stats */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Tableau de Bord</h1>
                    <p className="text-gray-500 dark:text-gray-400">Vue d'ensemble et gestion des vendeurs</p>
                </div>
                <div className="flex gap-3">
                    <div className="bg-white dark:bg-gray-800 px-5 py-3 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm flex flex-col items-center min-w-[100px]">
                        <span className="text-2xl font-bold text-gray-900 dark:text-white">{sellers.length}</span>
                        <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Total</span>
                    </div>
                    <div className="bg-white dark:bg-gray-800 px-5 py-3 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm flex flex-col items-center min-w-[100px]">
                        <span className="text-2xl font-bold text-yellow-500">{sellers.filter(s => s.status === 'pending').length}</span>
                        <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">En Attente</span>
                    </div>
                </div>
            </div>

            {/* Filters Bar */}
            <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm flex flex-col sm:flex-row gap-4 justify-between sticky top-0 z-10">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Rechercher un vendeur, une boutique..."
                        className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm text-gray-900 dark:text-gray-100"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex items-center gap-2">
                    <Filter className="w-4 h-4 text-gray-400" />
                    <select
                        className="px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 text-gray-900 dark:text-gray-100"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value as any)}
                    >
                        <option value="all">Tous les statuts</option>
                        <option value="pending">En attente</option>
                        <option value="approved">Validés</option>
                        <option value="rejected">Rejetés</option>
                    </select>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-gray-50 dark:bg-gray-900/50">
                            <tr>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Vendeur</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Boutique</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Statut</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                            {filteredSellers.map((seller) => (
                                <tr key={seller.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-700/20 transition-colors cursor-pointer" onClick={() => setSelectedSeller(seller)}>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 flex items-center justify-center font-bold text-xs uppercase shrink-0">
                                                {seller.first_name?.[0]}{seller.last_name?.[0]}
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-gray-900 dark:text-white">{seller.first_name} {seller.last_name}</p>
                                                <p className="text-xs text-gray-500 truncate max-w-[150px]">{seller.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col">
                                            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">{seller.shop_name}</span>
                                            <span className="text-xs text-gray-400">{seller.category}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium 
                                      ${seller.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:text-yellow-200 dark:bg-yellow-900/30' :
                                                seller.status === 'approved' ? 'bg-green-100 text-green-800 dark:text-green-200 dark:bg-green-900/30' : 'bg-red-100 text-red-800 dark:text-red-200 dark:bg-red-900/30'}`}>
                                            {seller.status === 'pending' ? 'En attente' : seller.status === 'approved' ? 'Validé' : 'Rejeté'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-500">
                                        {new Date(seller.created_at).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4 text-right flex items-center justify-end gap-2">
                                        <button onClick={(e) => { e.stopPropagation(); setSelectedSeller(seller); }} className="text-primary-500 hover:text-primary-600 text-sm font-medium px-3 py-1 bg-primary-50 dark:bg-primary-900/10 rounded-full transition-colors">
                                            Voir
                                        </button>
                                        {(userRole === 'admin' || userRole === 'superadmin') && (
                                            <button
                                                onClick={(e) => handleDelete(e, seller.id)}
                                                className="text-red-500 hover:text-red-600 p-1.5 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors"
                                                title="Supprimer"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                            {filteredSellers.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                                        Aucun vendeur ne correspond à votre recherche.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* MODAL (Pop-up) */}
            {selectedSeller && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6" role="dialog">
                    {/* Backdrop */}
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={closeModal} />

                    {/* Modal Content */}
                    <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto flex flex-col animate-in fade-in zoom-in-95 duration-200">
                        {/* Modal Header */}
                        <div className="sticky top-0 z-10 bg-white dark:bg-gray-800 px-6 py-4 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center bg-opacity-95 backdrop-blur-sm">
                            <h2 className="text-lg font-bold text-gray-900 dark:text-white">Détails du Vendeur</h2>
                            <button onClick={closeModal} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors text-gray-500">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="p-6 md:p-8 space-y-8">
                            {/* Top Section: Profile & Basics */}
                            <div className="flex flex-col md:flex-row gap-6 items-start">
                                {/* Default Profile Photo */}
                                <div className="shrink-0 flex justify-center w-full md:w-auto">
                                    <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full border-4 border-gray-50 dark:border-gray-700 overflow-hidden relative shadow-md bg-gray-100">
                                        <Image
                                            src={selectedSeller.category_other ?
                                                `https://ui-avatars.com/api/?name=${encodeURIComponent(selectedSeller.first_name)}+${encodeURIComponent(selectedSeller.last_name)}&background=random&color=fff&size=200`
                                                : `https://ui-avatars.com/api/?name=${encodeURIComponent(selectedSeller.first_name)}+${encodeURIComponent(selectedSeller.last_name)}&background=random&color=fff&size=200`
                                            }
                                            alt={`${selectedSeller.first_name} ${selectedSeller.last_name}`}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                </div>

                                <div className="flex-1 space-y-3 w-full text-center md:text-left">
                                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{selectedSeller.first_name} {selectedSeller.last_name}</h3>
                                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold 
                                      ${selectedSeller.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:text-yellow-200 dark:bg-yellow-900/30' :
                                                selectedSeller.status === 'approved' ? 'bg-green-100 text-green-800 dark:text-green-200 dark:bg-green-900/30' : 'bg-red-100 text-red-800 dark:text-red-200 dark:bg-red-900/30'}`}>
                                            {selectedSeller.status === 'pending' ? 'En attente' : selectedSeller.status === 'approved' ? 'Validé' : 'Rejeté'}
                                        </span>
                                    </div>
                                    <div className="flex flex-col md:flex-row items-center md:items-start gap-2 md:gap-6 text-gray-500">
                                        <p className="flex items-center gap-2">
                                            <Mail size={16} /> {selectedSeller.email}
                                        </p>
                                        <p className="flex items-center gap-2">
                                            <Phone size={16} /> {selectedSeller.phone}
                                        </p>
                                    </div>
                                    <p className="text-gray-400 text-sm mt-1">
                                        Membre depuis le {new Date(selectedSeller.created_at).toLocaleDateString()}
                                    </p>
                                </div>
                            </div>

                            <hr className="border-gray-100 dark:border-gray-700" />

                            {/* Content Grid */}
                            <div className="grid md:grid-cols-2 gap-8">
                                {/* Boutique */}
                                <div className="space-y-4">
                                    <h4 className="text-sm font-bold uppercase text-gray-400 tracking-wider">La Boutique</h4>
                                    <div className="bg-gray-50 dark:bg-gray-900/50 p-5 rounded-xl space-y-4 border border-gray-100 dark:border-gray-700/50">
                                        <div className="flex items-start gap-3">
                                            <Store className="w-5 h-5 text-primary-500 mt-1 shrink-0" />
                                            <div>
                                                <span className="block font-medium text-gray-900 dark:text-white">{selectedSeller.shop_name}</span>
                                                <span className="text-sm text-gray-500 capitalize">{selectedSeller.shop_type === 'enligne' ? 'Boutique en ligne' : 'Boutique physique'}</span>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-3">
                                            <Tag className="w-5 h-5 text-primary-500 mt-1 shrink-0" />
                                            <div>
                                                <span className="block font-medium text-gray-900 dark:text-white">{selectedSeller.category}</span>
                                                {selectedSeller.category_other && <span className="text-sm text-gray-500">({selectedSeller.category_other})</span>}
                                            </div>
                                        </div>
                                        {selectedSeller.shop_type === 'enligne' && (
                                            <div className="flex items-start gap-3">
                                                <Globe className="w-5 h-5 text-primary-500 mt-1 shrink-0" />
                                                <div className="overflow-hidden">
                                                    <span className="block font-medium text-gray-900 dark:text-white">Présence en ligne</span>
                                                    <p className="text-sm text-blue-500 truncate">@{selectedSeller.online_handle}</p>
                                                    <div className="flex flex-wrap gap-1 mt-1">
                                                        {selectedSeller.online_platforms?.map(p => (
                                                            <span key={p} className="text-[10px] bg-white border border-gray-200 px-1.5 py-0.5 rounded text-gray-600">{p}</span>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Localisation */}
                                <div className="space-y-4">
                                    <h4 className="text-sm font-bold uppercase text-gray-400 tracking-wider">Localisation</h4>
                                    <div className="bg-gray-50 dark:bg-gray-900/50 p-5 rounded-xl space-y-4 border border-gray-100 dark:border-gray-700/50 h-full">
                                        <div className="flex items-start gap-3">
                                            <MapPin className="w-5 h-5 text-primary-500 mt-1 shrink-0" />
                                            <div>
                                                <span className="block font-medium text-gray-900 dark:text-white">{selectedSeller.city}</span>
                                                <span className="text-sm text-gray-500">{selectedSeller.quarter}</span>
                                                {selectedSeller.location_details && (
                                                    <p className="text-sm text-gray-500 mt-2 italic border-l-2 border-gray-200 pl-2">
                                                        "{selectedSeller.location_details}"
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Footer Actions */}
                        <div className="sticky bottom-0 bg-white dark:bg-gray-800 p-6 border-t border-gray-100 dark:border-gray-700 flex flex-col-reverse sm:flex-row justify-end gap-3 rounded-b-2xl bg-opacity-95 backdrop-blur-sm">
                            <button onClick={closeModal} className="px-5 py-2.5 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 font-medium transition-colors w-full sm:w-auto">
                                Fermer
                            </button>
                            {selectedSeller.status === 'pending' && (
                                <>
                                    <button className="px-5 py-2.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 font-medium transition-colors w-full sm:w-auto">
                                        Rejeter
                                    </button>
                                    <button className="px-5 py-2.5 rounded-lg bg-primary-500 text-white hover:bg-primary-600 font-medium transition-colors shadow-lg shadow-primary-500/20 w-full sm:w-auto flex items-center justify-center gap-2">
                                        <CheckCircle size={18} />
                                        Valider le vendeur
                                    </button>
                                </>
                            )}
                            {(userRole === 'admin' || userRole === 'superadmin') && (
                                <button
                                    onClick={(e) => handleDelete(e, selectedSeller.id)}
                                    className="px-5 py-2.5 rounded-lg border border-red-200 bg-red-50 dark:bg-red-900/10 text-red-600 hover:bg-red-100 font-medium transition-colors w-full sm:w-auto flex items-center justify-center gap-2"
                                >
                                    <Trash2 size={18} />
                                    Supprimer définitivement
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}
