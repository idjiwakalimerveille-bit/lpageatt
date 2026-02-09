'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';
import { ArrowLeft, MapPin, Phone, Mail, Store, Tag, Globe, CheckCircle, XCircle } from 'lucide-react';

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

export default function SellerDetails() {
    const router = useRouter();
    const params = useParams();
    const id = params.id as string;

    const [seller, setSeller] = useState<Seller | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkAuthAndFetch = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (!session) {
                router.push('/admin/login');
                return;
            }

            const { data, error } = await supabase
                .from('sellers')
                .select('*')
                .eq('id', id)
                .single();

            if (!error) {
                setSeller(data);
            }
            setLoading(false);
        };

        checkAuthAndFetch();
    }, [id, router]);


    if (loading) return <div className="p-10 text-center">Chargement...</div>;
    if (!seller) return <div className="p-10 text-center">Vendeur introuvable.</div>;

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-10 px-4">
            <div className="max-w-4xl mx-auto">
                <Link
                    href="/admin/dashboard"
                    className="inline-flex items-center text-sm text-gray-500 hover:text-gray-900 mb-6 transition"
                >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Retour au tableau de bord
                </Link>

                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
                    {/* Header */}
                    <div className="px-8 py-6 border-b border-gray-200 dark:border-gray-700 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                                {seller.shop_name}
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium 
                            ${seller.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                        seller.status === 'approved' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                    {seller.status === 'pending' ? 'En attente' : seller.status}
                                </span>
                            </h1>
                            <p className="text-gray-500 mt-1">
                                Inscrit le {new Date(seller.created_at).toLocaleDateString()} à {new Date(seller.created_at).toLocaleTimeString()}
                            </p>
                        </div>
                        <div className="flex gap-2">
                            {/* Placeholder for future Actions */}
                            <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition">
                                Contacter
                            </button>
                            {seller.status === 'pending' && (
                                <button className="px-4 py-2 bg-primary-500 text-white rounded-lg text-sm font-medium hover:bg-primary-600 transition">
                                    Valider
                                </button>
                            )}
                        </div>
                    </div>

                    <div className="p-8 grid md:grid-cols-2 gap-8">
                        {/* Column 1: Store Details */}
                        <div className="space-y-6">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white border-b pb-2">Information Boutique</h3>

                            <div className="grid grid-cols-[24px_1fr] gap-3">
                                <Tag className="w-5 h-5 text-gray-400" />
                                <div>
                                    <span className="block text-sm text-gray-500">Catégorie</span>
                                    <span className="font-medium">{seller.category} {seller.category_other && `(${seller.category_other})`}</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-[24px_1fr] gap-3">
                                <Store className="w-5 h-5 text-gray-400" />
                                <div>
                                    <span className="block text-sm text-gray-500">Type de boutique</span>
                                    <span className="font-medium capitalize">{seller.shop_type}</span>
                                </div>
                            </div>

                            {seller.shop_type === 'enligne' && (
                                <div className="grid grid-cols-[24px_1fr] gap-3">
                                    <Globe className="w-5 h-5 text-gray-400" />
                                    <div>
                                        <span className="block text-sm text-gray-500">Présence en ligne</span>
                                        <div className="flex flex-wrap gap-1 mt-1">
                                            {seller.online_platforms?.map(p => (
                                                <span key={p} className="text-xs bg-gray-100 px-2 py-1 rounded">{p}</span>
                                            ))}
                                        </div>
                                        {seller.online_handle && <p className="text-sm mt-1 text-blue-500">@{seller.online_handle}</p>}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Column 2: Personal & Contact */}
                        <div className="space-y-6">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white border-b pb-2">Vendeur & Contact</h3>

                            <div className="grid grid-cols-[24px_1fr] gap-3">
                                <div className="w-5 h-5 flex items-center justify-center font-bold text-gray-400 text-xs border border-gray-400 rounded">ID</div>
                                <div>
                                    <span className="block text-sm text-gray-500">Identité</span>
                                    <span className="font-medium">{seller.first_name} {seller.last_name}</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-[24px_1fr] gap-3">
                                <Phone className="w-5 h-5 text-gray-400" />
                                <div>
                                    <span className="block text-sm text-gray-500">Téléphone</span>
                                    <a href={`tel:${seller.phone}`} className="font-medium hover:text-primary-500">{seller.phone}</a>
                                </div>
                            </div>

                            <div className="grid grid-cols-[24px_1fr] gap-3">
                                <Mail className="w-5 h-5 text-gray-400" />
                                <div>
                                    <span className="block text-sm text-gray-500">Email</span>
                                    <a href={`mailto:${seller.email}`} className="font-medium hover:text-primary-500">{seller.email}</a>
                                </div>
                            </div>

                            <div className="grid grid-cols-[24px_1fr] gap-3">
                                <MapPin className="w-5 h-5 text-gray-400" />
                                <div>
                                    <span className="block text-sm text-gray-500">Localisation</span>
                                    <span className="font-medium">{seller.city}, {seller.quarter}</span>
                                    {seller.location_details && <p className="text-sm text-gray-500 mt-1">{seller.location_details}</p>}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
