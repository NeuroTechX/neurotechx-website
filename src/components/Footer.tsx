import Link from '@/components/IntentLink';
import { Linkedin, Instagram, Youtube, Github, Facebook } from 'lucide-react';
import type { Dictionary } from '@/i18n/fr';
import { localizePath, type Locale } from '@/i18n/routes';
import styles from './Footer.module.css';

// Brand glyphs lucide doesn't ship (Bluesky, X)
function BlueskyIcon({ width = 20, height = 20 }: { width?: number; height?: number }) {
    return (
        <svg width={width} height={height} viewBox="0 0 568 501" fill="currentColor" aria-hidden="true">
            <path d="M123.121 33.664C188.241 82.553 258.281 181.68 284 234.873c25.719-53.193 95.759-152.32 160.879-201.21C491.866-1.611 568-28.906 568 57.947c0 17.346-9.945 145.713-15.778 166.555-20.275 72.453-94.155 90.933-159.875 79.748C507.222 323.8 536.444 388.56 473.333 453.32c-119.86 122.992-172.272-30.859-185.702-70.281-2.462-7.227-3.614-10.608-3.631-7.733-.017-2.875-1.169.506-3.631 7.733-13.43 39.422-65.842 193.273-185.702 70.281-63.111-64.76-33.89-129.52 80.986-149.071-65.72 11.185-139.6-7.295-159.875-79.748C9.945 203.66 0 75.293 0 57.947 0-28.906 76.135-1.611 123.121 33.664Z" />
        </svg>
    );
}
function XIcon({ width = 20, height = 20 }: { width?: number; height?: number }) {
    return (
        <svg width={width} height={height} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
    );
}
function HuggingFaceIcon({ width = 20, height = 20 }: { width?: number; height?: number }) {
    return (
        <svg width={width} height={height} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12.025 1.13c-5.77 0-10.449 4.647-10.449 10.378 0 1.112.178 2.181.503 3.185.064-.222.203-.444.416-.577a.96.96 0 0 1 .524-.15c.293 0 .584.124.84.284.278.173.48.408.71.694.226.282.458.611.684.951v-.014c.017-.324.106-.622.264-.874s.403-.487.762-.543c.3-.047.596.06.787.203s.31.313.4.467c.15.257.212.468.233.542.01.026.653 1.552 1.657 2.54.616.605 1.01 1.223 1.082 1.912.055.537-.096 1.059-.38 1.572.637.121 1.294.187 1.967.187.657 0 1.298-.063 1.921-.178-.287-.517-.44-1.041-.384-1.581.07-.69.465-1.307 1.081-1.913 1.004-.987 1.647-2.513 1.657-2.539.021-.074.083-.285.233-.542.09-.154.208-.323.4-.467a1.08 1.08 0 0 1 .787-.203c.359.056.604.29.762.543s.247.55.265.874v.015c.225-.34.457-.67.683-.952.23-.286.432-.52.71-.694.257-.16.547-.284.84-.285a.97.97 0 0 1 .524.151c.228.143.373.388.43.625l.006.04a10.3 10.3 0 0 0 .534-3.273c0-5.731-4.678-10.378-10.449-10.378M8.327 6.583a1.5 1.5 0 0 1 .713.174 1.487 1.487 0 0 1 .617 2.013c-.183.343-.762-.214-1.102-.094-.38.134-.532.914-.917.71a1.487 1.487 0 0 1 .69-2.803m7.486 0a1.487 1.487 0 0 1 .689 2.803c-.385.204-.536-.576-.916-.71-.34-.12-.92.437-1.103.094a1.487 1.487 0 0 1 .617-2.013 1.5 1.5 0 0 1 .713-.174m-10.68 1.55a.96.96 0 1 1 0 1.921.96.96 0 0 1 0-1.92m13.838 0a.96.96 0 1 1 0 1.92.96.96 0 0 1 0-1.92M8.489 11.458c.588.01 1.965 1.157 3.572 1.164 1.607-.007 2.984-1.155 3.572-1.164.196-.003.305.12.305.454 0 .886-.424 2.328-1.563 3.202-.22-.756-1.396-1.366-1.63-1.32q-.011.001-.02.006l-.044.026-.01.008-.03.024q-.018.017-.035.036l-.032.04a1 1 0 0 0-.058.09l-.014.025q-.049.088-.11.19a1 1 0 0 1-.083.116 1.2 1.2 0 0 1-.173.18q-.035.029-.075.058a1.3 1.3 0 0 1-.251-.243 1 1 0 0 1-.076-.107c-.124-.193-.177-.363-.337-.444-.034-.016-.104-.008-.2.022q-.094.03-.216.087-.06.028-.125.063l-.13.074q-.067.04-.136.086a3 3 0 0 0-.135.096 3 3 0 0 0-.26.219 2 2 0 0 0-.12.121 2 2 0 0 0-.106.128l-.002.002a2 2 0 0 0-.09.132l-.001.001a1.2 1.2 0 0 0-.105.212q-.013.036-.024.073c-1.139-.875-1.563-2.317-1.563-3.203 0-.334.109-.457.305-.454m.836 10.354c.824-1.19.766-2.082-.365-3.194-1.13-1.112-1.789-2.738-1.789-2.738s-.246-.945-.806-.858-.97 1.499.202 2.362c1.173.864-.233 1.45-.685.64-.45-.812-1.683-2.896-2.322-3.295s-1.089-.175-.938.647 2.822 2.813 2.562 3.244-1.176-.506-1.176-.506-2.866-2.567-3.49-1.898.473 1.23 2.037 2.16c1.564.932 1.686 1.178 1.464 1.53s-3.675-2.511-4-1.297c-.323 1.214 3.524 1.567 3.287 2.405-.238.839-2.71-1.587-3.216-.642-.506.946 3.49 2.056 3.522 2.064 1.29.33 4.568 1.028 5.713-.624m5.349 0c-.824-1.19-.766-2.082.365-3.194 1.13-1.112 1.789-2.738 1.789-2.738s.246-.945.806-.858.97 1.499-.202 2.362c-1.173.864.233 1.45.685.64.451-.812 1.683-2.896 2.322-3.295s1.089-.175.938.647-2.822 2.813-2.562 3.244 1.176-.506 1.176-.506 2.866-2.567 3.49-1.898-.473 1.23-2.037 2.16c-1.564.932-1.686 1.178-1.464 1.53s3.675-2.511 4-1.297c.323 1.214-3.524 1.567-3.287 2.405.238.839 2.71-1.587 3.216-.642.506.946-3.49 2.056-3.522 2.064-1.29.33-4.568 1.028-5.713-.624" />
        </svg>
    );
}

// Pages not in the top menu belong here so they stay findable. href values are English
// route paths; localizePath gives the French address.
function footerSections(t: Dictionary['footer']) {
    const l = t.links;
    return [
        {
            heading: t.getInvolved,
            links: [
                { name: l.community, href: '/community' },
                { name: l.joinTeam, href: '/join-the-team' },
                { name: l.students, href: '/students' },
                { name: l.newsletter, href: '/newsletter' },
                { name: l.donate, href: '/donate' },
            ],
        },
        {
            heading: t.learn,
            links: [
                { name: l.education, href: '/education' },
                { name: l.primer, href: '/primer' },
                { name: l.glossary, href: '/glossary' },
                { name: l.safetyEthics, href: '/safety-and-ethics' },
                { name: l.contentLab, href: '/content-lab' },
                { name: l.reports, href: '/reports' },
            ],
        },
        {
            heading: t.resources,
            links: [
                { name: l.funding, href: '/funding' },
                { name: l.jobs, href: '/jobs' },
                { name: l.ecosystem, href: '/ecosystem' },
                { name: l.compute, href: '/compute' },
                { name: l.neuroai, href: '/neuroai' },
                { name: l.focusedUltrasound, href: '/focused-ultrasound' },
                { name: l.implantedBci, href: '/implanted-bci' },
                { name: l.opmMeg, href: '/opm-meg' },
                { name: l.adaptiveDbs, href: '/adaptive-dbs' },
                { name: l.temporalInterference, href: '/temporal-interference' },
                { name: l.neurorights, href: '/neurorights' },
                { name: l.tms, href: '/tms' },
                { name: l.guide, href: '/guide' },
                { name: l.handbook, href: '/handbook' },
            ],
        },
        {
            heading: t.organization,
            links: [
                { name: l.about, href: '/about' },
                { name: l.events, href: '/events' },
                { name: l.news, href: '/news' },
                { name: l.projects, href: '/projects' },
                { name: l.transparency, href: '/transparency' },
            ],
        },
    ];
}

export default function Footer({ lang, t: dict }: { lang: Locale; t: Dictionary }) {
    const t = dict.footer;
    const href = (path: string) => localizePath(path, lang);
    const socialLinks = [
        { name: 'Bluesky', url: 'https://bsky.app/profile/neurotechx.bsky.social', icon: BlueskyIcon },
        { name: 'X', url: 'https://x.com/neurotechx', icon: XIcon },
        { name: 'GitHub', url: 'https://github.com/NeuroTechX', icon: Github },
        { name: 'YouTube', url: 'https://www.youtube.com/@neurotechx', icon: Youtube },
        { name: 'LinkedIn', url: 'https://www.linkedin.com/company/neurotechx', icon: Linkedin },
        { name: 'Instagram', url: 'https://www.instagram.com/neurotechx', icon: Instagram },
        { name: 'Facebook', url: 'https://www.facebook.com/neurotechx', icon: Facebook },
        { name: 'Hugging Face', url: 'https://huggingface.co/NeuroTechX', icon: HuggingFaceIcon },
    ];

    return (
        <footer className={styles.footer}>
            <nav aria-label={t.label} className={styles.sections}>
                {footerSections(t).map((section) => (
                    <div key={section.heading}>
                        <h2 className={styles.sectionHeading}>{section.heading}</h2>
                        <ul className={styles.sectionLinks}>
                            {section.links.map((link) => (
                                <li key={link.href}>
                                    <Link href={href(link.href)} className={styles.sectionLink}>
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </nav>
            <div className={styles.container}>
                <div className={styles.copyright}>
                    <p>
                        © {new Date().getFullYear()} NeuroTechX. <Link href={href('/code-of-conduct')} className="hover:underline">{t.conduct}</Link> · <Link href={href('/privacy')} className="hover:underline">{t.privacy}</Link> · <Link href={href('/transparency')} className="hover:underline">{t.transparency}</Link>
                    </p>
                    <p className={styles.legal}>
                        {t.legal}
                    </p>
                </div>
                <div className={styles.socialLinks}>
                    {socialLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={link.name}
                            className={styles.socialLink}
                        >
                            <link.icon width={20} height={20} />
                            <span className={styles.srOnly}>{link.name}</span>
                        </a>
                    ))}
                </div>
            </div>
        </footer>
    );
}
