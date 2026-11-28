import { Metadata } from 'next';
import { generateSeoMetadata } from '@/lib/seo/metadata';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
    const { lang } = await params;
    return generateSeoMetadata({
        lang,
        path: '/products/apd',
        title: lang === 'tr'
            ? 'M·AI | SAP için Yapay Zekâ Destekli Fatura Otomasyonu'
            : 'M·AI | AI-Powered Invoice Automation for SAP',
        description: lang === 'tr'
            ? 'M·AI, gelen faturaları şirketinize özel yapay zekâyla SAP kaydına hazırlar. Önerileri inceleyin ve kaydı muhasebe ekibinizin kontrolünde tamamlayın.'
            : 'M·AI prepares incoming invoices for SAP using AI tailored to your company. Your accounting team reviews the suggestions and completes the posting.',
    });
}

export default function ApdLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="bg-[#060d1a] min-h-screen">
            {children}
        </div>
    );
}
