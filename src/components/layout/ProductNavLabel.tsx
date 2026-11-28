'use client';

import { usePathname } from 'next/navigation';
import AiaWordmark from '@/components/marketing/AiaWordmark';

export default function ProductNavLabel({ lang, wordmark = false }: { lang: string; wordmark?: boolean }) {
    const pathname = usePathname();
    const isHome = pathname === `/${lang}`;
    const isProduct = pathname === `/${lang}/products/apd`;
    const name = isHome ? 'M·AI' : isProduct ? 'MAI' : 'AIA';
    if (wordmark) return isHome || isProduct ? <span>{name}</span> : <AiaWordmark />;
    return <>{name} · {lang === 'en' ? 'Invoice Automation' : 'Fatura Otomasyonu'}</>;
}
