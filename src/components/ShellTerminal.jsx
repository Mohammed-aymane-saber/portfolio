import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const ShellTerminal = () => {
    const { i18n } = useTranslation();
    const isFr = i18n.language.startsWith('fr');
    const inputRef = useRef(null);
    const outputRef = useRef(null);
    const [command, setCommand] = useState('');
    const [history, setHistory] = useState([]);
    const [historyIndex, setHistoryIndex] = useState(-1);
    const [output, setOutput] = useState([]);
    const [showReturn, setShowReturn] = useState(false);
    const [cwd, setCwd] = useState('~');

    const sections = [
        { id: 'home', name: 'home', fr: 'retour à l’accueil', en: 'back to the top' },
        { id: 'about', name: 'about', fr: 'mon profil et mes études', en: 'profile and education' },
        { id: 'experience', name: 'experience', fr: 'expériences et résultats', en: 'experience and impact' },
        { id: 'skills', name: 'skills', fr: 'logiciel, DevOps et cloud', en: 'software, DevOps, and cloud' },
        { id: 'projects', name: 'projects', fr: '3 projets vedettes + archive complète', en: '3 featured projects + full archive' },
        { id: 'certifications', name: 'certifications', fr: 'certifications', en: 'certifications' },
        { id: 'contact', name: 'contact', fr: 'me contacter', en: 'get in touch' }
    ];

    useEffect(() => {
        if (outputRef.current) outputRef.current.scrollTo({ top: outputRef.current.scrollHeight, behavior: 'smooth' });
    }, [output]);

    const navigate = (id) => {
        if (id === 'projects' && window.location.pathname.replace(/\/+$/, '') !== '/projects') {
            window.location.assign('/projects');
            return;
        }
        const section = document.getElementById(id);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
            setCwd(`~/${id}`);
            setShowReturn(id !== 'shell-terminal');
        } else {
            window.location.assign(`/#${id}`);
        }
    };

    const runCommand = (raw) => {
        const trimmed = raw.trim();
        if (!trimmed) return;
        const [verbRaw, ...argParts] = trimmed.split(/\s+/);
        const verb = verbRaw.toLowerCase();
        const rawArg = argParts.join(' ').toLowerCase().trim();
        const arg = rawArg.replace(/^~\//, '').replace(/^\/+/, '').replace(/\/$/, '');
        const entry = { command: trimmed, path: cwd, lines: [], links: false, empty: false };

        if (verb === 'help' || verb === '?') {
            entry.lines = isFr
                ? ['help                  afficher cette aide', 'ls                    lister les destinations', 'cd <section>          aller à une section', 'cd projects           ouvrir tous les projets', 'cd ..                 revenir au shell', 'whoami / cat about.md lire mon profil', 'clear / history / sudo autres commandes']
                : ['help                  show this guide', 'ls                    list destinations', 'cd <section>          go to a section', 'cd projects           open all projects', 'cd ..                 return to the shell', 'whoami / cat about.md read my profile', 'clear / history / sudo more commands'];
        } else if (verb === 'ls') {
            if (cwd === '~') {
                entry.lines = sections.map((section) => ({ name: section.name, description: isFr ? section.fr : section.en, id: section.id }));
                entry.links = true;
            } else {
                entry.empty = true;
            }
        } else if (verb === 'cd') {
            if (rawArg === '..' || rawArg === '~' || rawArg === '/' || arg === '') {
                entry.lines = [isFr ? 'Retour au shell. Tu peux aussi continuer à faire défiler la page.' : 'Back at the shell. You can also keep scrolling the page.'];
                setCwd('~');
                setShowReturn(false);
                document.getElementById('shell-terminal')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            } else {
                const aliases = { xp: 'experience', work: 'projects', portfolio: 'home', home: 'home', 'à-propos': 'about' };
                const sectionName = aliases[arg] || arg;
                const section = sections.find((item) => item.name === sectionName);
                if (section) {
                    if (section.id === 'projects') {
                        window.location.assign('/projects');
                        return;
                    }
                    entry.lines = [isFr ? `J’y vais : ~/${section.name}` : `On my way: ~/${section.name}`];
                    navigate(section.id);
                } else {
                    entry.lines = isFr
                        ? [`« ${arg} » n’est pas dans mon portfolio. Aucun serveur n’a été redémarré, promis.`, 'Tape `ls` pour voir les destinations.']
                        : [`“${arg}” isn’t in my portfolio. No servers were restarted, promise.`, 'Type `ls` to see destinations.'];
                }
            }
        } else if (verb === 'whoami') {
            entry.lines = isFr
                ? [' Mohammed Aymane Saber —  ingénieur en génie informatique.', 'Développement logiciel, DevOps et cloud : du code jusqu’à la production.']
                : [' Mohammed Aymane Saber — software engineer.', 'Software engineering, DevOps, and cloud: from code to production.'];
        } else if (verb === 'cat' && (!arg || arg === 'about.md')) {
            entry.lines = isFr
                ? [' Ingénieur Informatique de l’ENSA Tétouan.', 'Je conçois des applications et j’explore l’automatisation, le CI/CD et le cloud.', 'Objectif : construire des systèmes utiles et fiables.']
                : ['Software engineer from ENSA Tetouan.', 'I build applications and explore automation, CI/CD, and cloud.', 'Goal: create useful and reliable systems.'];
        } else if (verb === 'clear') {
            setOutput([]);
            setHistory((items) => [...items, trimmed].slice(-20));
            setCommand('');
            return;
        } else if (verb === 'history') {
            entry.lines = history.length ? history.slice(-8) : [isFr ? 'Pas encore de commandes. Commence par `help`.' : 'No commands yet. Start with `help`.'];
        } else if (verb === 'sudo') {
            entry.lines = [isFr ? 'Permission refusée : le recruteur garde les droits admin ' : 'Permission denied: the recruiter keeps admin rights '];
        } else {
            entry.lines = isFr
                ? [`Commande « ${verbRaw} » inconnue. Même les bons ingénieurs consultent la doc.`, 'Essaie `help` — ton terminal ne le prendra pas mal.']
                : [`Unknown command “${verbRaw}”. Good engineers read the docs too.`, 'Try `help` — your terminal won’t take it personally.'];
        }

        setOutput((items) => [...items, entry].slice(-10));
        setHistory((items) => [...items, trimmed].slice(-20));
        setHistoryIndex(-1);
        setCommand('');
    };

    const handleKeyDown = (event) => {
        if (event.key === 'ArrowUp' && history.length) {
            event.preventDefault();
            const next = Math.min(historyIndex + 1, history.length - 1);
            setHistoryIndex(next);
            setCommand(history[history.length - 1 - next]);
        }
        if (event.key === 'ArrowDown' && historyIndex >= 0) {
            event.preventDefault();
            const next = historyIndex - 1;
            setHistoryIndex(next);
            setCommand(next < 0 ? '' : history[history.length - 1 - next]);
        }
    };

    const quickCommands = ['help', 'ls', 'cd projects'];

    return <>
        <section id="shell-terminal" className="shell-section" aria-label={isFr ? 'Navigation terminal facultative' : 'Optional navigation terminal'}>
            <div className="shell-card">
                <div className="shell-topbar"><div className="window-dots"><i /><i /><i /></div><span>AYMANE&apos;S WORLD <b>/</b> NAVIGATION</span><span className="shell-optional">{isFr ? 'FACULTATIF' : 'OPTIONAL'}</span></div>
                <div className="shell-intro">
                    <div><p className="shell-kicker">{isFr ? 'UN RACCOURCI, AU CHOIX' : 'AN OPTIONAL SHORTCUT'}</p><h2>{isFr ? 'Tu préfères le shell ?' : 'Prefer the shell?'}</h2><p>{isFr ? 'Tape une commande ou clique un exemple. Le scroll normal reste toujours disponible.' : 'Type a command or click an example. Normal scrolling is always available.'}</p></div>
                    <span className="shell-terminal-mark" aria-hidden="true">&gt;_</span>
                </div>
                <div className="shell-quick-actions" aria-label={isFr ? 'Exemples de commandes' : 'Command examples'}>
                    <span>{isFr ? 'ESSAYER :' : 'TRY :'}</span>
                    {quickCommands.map((item) => <button key={item} onClick={() => runCommand(item)}>{item}<i>↵</i></button>)}
                </div>
                <div className="terminal-window">
                    <div className="terminal-output" ref={outputRef} aria-live="polite" aria-relevant="additions">
                        {!output.length && <p className="terminal-welcome">{isFr ? 'Bienvenue dans aymane’s@world. Commence avec' : 'Welcome to aymane’s@world. Start with'} <button onClick={() => runCommand('help')}>help</button> {isFr ? 'ou utilise les exemples ci-dessus.' : 'or use one of the examples above.'}</p>}
                        <AnimatePresence initial={false}>
                            {output.map((item, index) => <motion.div className="terminal-entry" key={`${item.command}-${index}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
                                <p className="terminal-command-line"><span className="prompt-user">aymane&apos;s@world</span><span className="prompt-path">:{item.path}$</span> {item.command}</p>
                                {item.links ? <ul className="terminal-list">{item.lines.map((line) => <li key={line.id}><button onClick={() => navigate(line.id)}><b>{line.name}/</b><span>{line.description}</span><i>↗</i></button></li>)}</ul> : item.empty ? <p className="terminal-empty">{isFr ? 'Aucun contenu ici. Fais `cd ..` pour revenir à la racine.' : 'Nothing here. Use `cd ..` to return to the root.'}</p> : item.lines.map((line, lineIndex) => <p className="terminal-line" key={lineIndex}>{line}</p>)}
                            </motion.div>)}
                        </AnimatePresence>
                    </div>
                    <form className="terminal-form" onSubmit={(event) => { event.preventDefault(); runCommand(command); }}>
                        <label htmlFor="terminal-command"><span className="prompt-user">aymane&apos;s@world</span><span className="prompt-path">:{cwd}$</span></label>
                        <input ref={inputRef} id="terminal-command" value={command} onChange={(event) => setCommand(event.target.value)} onKeyDown={handleKeyDown} autoComplete="off" spellCheck="false" aria-label={isFr ? 'Commande de navigation' : 'Navigation command'} placeholder={isFr ? 'ex. cd experience' : 'e.g. cd experience'} />
                        <button className="terminal-submit" type="submit" aria-label={isFr ? 'Exécuter la commande' : 'Run command'}>↵</button>
                    </form>
                    <div className="terminal-footnote">↑ ↓ {isFr ? 'historique' : 'history'} <span>·</span> {isFr ? 'Entrée pour exécuter' : 'Enter to run'}</div>
                </div>
            </div>
        </section>
        {showReturn && <button className="return-shell" onClick={() => { setShowReturn(false); document.getElementById('shell-terminal')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); inputRef.current?.focus(); }}>⌘ {isFr ? 'Retour au shell' : 'Back to shell'}</button>}
    </>;
};

export default ShellTerminal;
