import SellerForm from '@/components/sections/seller-form';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Rejoindre AHIZAN - Inscription Vendeur',
    description: 'Créez votre boutique gratuitement sur AHIZAN et commencez à vendre partout au Bénin.',
};

export default function JoinPage() {
    return (
        <div className="pt-24 pb-20">
            <SellerForm />
        </div>
    );
}
