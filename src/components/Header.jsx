import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const Header = () => {
    const { t, i18n } = useTranslation();
    const [active, setActive] = useState('home');
    const [menuOpen, setMenuOpen] = useState(false);

    const items = [
        ['about', t('nav.about')], ['experience', t('nav.experience')],
        ['skills', t('nav.skills')], ['projects', t('nav.projects')], ['contact', t('nav.contact')]
    ];

    useEffect(() => {
        const sections = ['about', 'experience', 'skills', 'projects', 'contact'];
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); });
        }, { rootMargin: '-25% 0px -60% 0px' });
        sections.forEach((id) => {
            const section = document.getElementById(id);
            if (section) observer.observe(section);
        });
        return () => observer.disconnect();
    }, []);

    const goTo = (id) => {
        setMenuOpen(false);
        const section = document.getElementById(id);
        if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        else window.location.assign(`/#${id}`);
    };

    return (
        <header className="site-header">
            <nav className="nav-wrap" aria-label={i18n.language.startsWith('fr') ? 'Navigation principale' : 'Main navigation'}>
                <a className="brand-mark" href="#home" onClick={(event) => { event.preventDefault(); goTo('home'); }} aria-label=" Mohammed Aymane Saber, home">
                    <span className="brand-monogram">AS</span><span className="brand-name"> Mohammed Aymane SABER<span className="brand-dot">.</span></span>
                </a>
                <div className="desktop-nav">
                    {items.map(([id, label]) => <button key={id} className={`nav-link ${active === id ? 'is-active' : ''}`} onClick={() => goTo(id)}>{label}</button>)}
                </div>
                <div className="nav-actions">
                    <button className="language-toggle" onClick={() => i18n.changeLanguage(i18n.language.startsWith('fr') ? 'en' : 'fr')} aria-label="Change language">
                        {i18n.language.startsWith('fr') ? 'FR / EN' : 'EN / FR'}
                    </button>
                    <a className="nav-contact" href="#contact" onClick={(event) => { event.preventDefault(); goTo('contact'); }}>{i18n.language.startsWith('fr') ? 'Me contacter' : 'Let’s talk'} <span aria-hidden="true">↗</span></a>
                    <button className="menu-toggle" aria-expanded={menuOpen} aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
                </div>
            </nav>
            <AnimatePresence>
                {menuOpen && <motion.div className="mobile-menu" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                    {items.map(([id, label]) => <button key={id} onClick={() => goTo(id)}>{label}<span>↗</span></button>)}
                </motion.div>}
            </AnimatePresence>
        </header>
    );
};

export default Header;
