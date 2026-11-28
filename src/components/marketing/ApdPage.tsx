import Link from 'next/link';
import { ArrowRight, ArrowUpRight, ClipboardCheck, FileText, ListChecks, Sparkles } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import { getApdContent } from '@/lib/i18n/services/apdProduct';
import styles from './Marketing.module.css';
import mai from './MaiProduct.module.css';

const icons = [FileText, Sparkles, ClipboardCheck];

export default function ApdPage({ lang }: { lang: string }) {
    const en = lang === 'en';
    const t = getApdContent(lang);

    return (
        <div className={styles.site}>
            <section className={`${styles.hero} ${styles.productHero}`}>
                <div className={styles.wrap}>
                    <nav className={styles.breadcrumb} aria-label={en ? 'Breadcrumb' : 'Sayfa yolu'}>
                        <Link href={`/${lang}`}>{en ? 'Home' : 'Ana sayfa'}</Link>
                        <span aria-hidden="true">/</span>
                        <span aria-current="page">MAI</span>
                    </nav>
                    <div className={styles.heroGrid}>
                        <div className={styles.heroCopy}>
                            <p className={mai.signature}><strong>MAI</strong><span>{t.label}</span></p>
                            <h1>{t.title}</h1>
                            <p className={styles.lead}>{t.lead}</p>
                            <div className={styles.actions}>
                                <a href="#contact-form" className={styles.primary}>{t.cta}<ArrowUpRight aria-hidden="true" /></a>
                                <a href="#apd-features" className={styles.textLink}>{t.explore}<ArrowRight aria-hidden="true" /></a>
                            </div>
                        </div>
                        <figure className={mai.example} aria-labelledby="mai-example">
                            <div className={mai.exampleTop}>
                                <span id="mai-example">{t.example}</span>
                                <span>01 / SAP</span>
                            </div>
                            <div className={mai.invoice}>
                                <FileText size={22} aria-hidden="true" />
                                <div><strong>{t.invoice}</strong><span>{t.exampleAmount}</span></div>
                            </div>
                            <div className={mai.suggestion}>
                                <p><Sparkles size={16} aria-hidden="true" />{t.suggestion}</p>
                                <dl>
                                    <div><dt>{t.account}</dt><dd>{t.accountValue}</dd></div>
                                    <div><dt>{t.cost}</dt><dd>{t.costValue}</dd></div>
                                </dl>
                            </div>
                            <p className={mai.review}><ListChecks size={17} aria-hidden="true" />{t.review}</p>
                            <figcaption>{t.exampleNote}</figcaption>
                        </figure>
                    </div>
                </div>
            </section>

            <section className={`${styles.invoiceSection} ${mai.anchor}`} id="apd-features">
                <div className={styles.wrap}>
                    <div className={styles.sectionHead}>
                        <div><p className={styles.eyebrow}>{t.explore}</p><h2>{t.workflowTitle}</h2></div>
                        <p>{t.workflowLead}</p>
                    </div>
                    <div className={styles.pillars}>
                        {t.pillars.map(([title, body], i) => {
                            const Icon = icons[i];
                            return <article key={title}><Icon aria-hidden="true" /><h3>{title}</h3><p>{body}</p></article>;
                        })}
                    </div>
                </div>
            </section>

            <section className={styles.section}>
                <div className={`${styles.wrap} ${styles.faqGrid}`}>
                    <div><p className={styles.eyebrow}>MAI</p><h2>{t.faqTitle}</h2></div>
                    <div className={styles.faq}>{t.faq.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
                </div>
            </section>

            <section className={styles.formSection}>
                <div className={`${styles.wrap} ${styles.formGrid}`}>
                    <div className={styles.formIntro}>
                        <p className={styles.eyebrow}>MAI</p>
                        <h2>{t.contactTitle}</h2>
                        <p>{t.contactLead}</p>
                        <a className={styles.textLink} href="mailto:info@btpsolution.com">info@btpsolution.com<ArrowUpRight aria-hidden="true" /></a>
                    </div>
                    <ContactForm lang={lang} purpose="apd" tone="light" />
                </div>
            </section>
        </div>
    );
}
