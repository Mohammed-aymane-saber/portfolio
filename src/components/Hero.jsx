import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const Hero = () => {
    const { i18n } = useTranslation();
    const isFr = i18n.language.startsWith('fr');
    const goTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

    return (
        <section id="home" className="hero-section">
            <div className="hero-grid-bg" aria-hidden="true" />
            <div className="hero-layout">
                <motion.div className="hero-copy" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
                    <p className="eyebrow"><span className="status-dot" />{isFr ? 'ÉTUDIANT INGÉNIEUR · DEVOPS & CLOUD · FÈS, MAROC' : 'SOFTWARE ENGINEERING STUDENT · DEVOPS & CLOUD · FES, MOROCCO'}</p>
                    <h1>{isFr ? <>Je construis des systèmes<br /><em>prêts pour la production.</em></> : <>I build software systems<br /><em>ready for production.</em></>}</h1>
                    <p className="hero-lede">{isFr
                        ? 'Étudiant en génie informatique, je conçois et développe des applications, puis je les automatise et les déploie grâce aux pratiques DevOps et aux technologies cloud.'
                        : 'Software engineering student designing and building applications, then automating and deploying them with DevOps practices and cloud technologies.'}</p>
                    <div className="hero-actions">
                        <button className="button button-primary" onClick={() => goTo('projects')}>{isFr ? 'Explorer mes projets' : 'Explore my work'} <span>↘</span></button>
                        <a className="button button-quiet" href="/Mohammed_Aymane_Saber.pdf" download>{isFr ? 'Télécharger mon CV' : 'Download my CV'} <span>↓</span></a>
                    </div>
                    
                </motion.div>

                <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.16, duration: 0.7 }}>
                    <div className="portrait-frame"><img src="/profile.jpeg" alt="Mohammed Aymane Saber" /></div>
                   
                    <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
                </motion.div>
            </div>
            <button className="scroll-cue" onClick={() => goTo('about')}><span>{isFr ? 'DÉFILER POUR EXPLORER' : 'SCROLL TO EXPLORE'}</span><i>↓</i></button>
        </section>
    );
};

export default Hero;
