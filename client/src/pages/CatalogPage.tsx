import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../stores/userStore';
import { labModules } from '../data/modules';
import { useSessionStore } from '../stores/sessionStore';
import { playButton, playClick } from '../services/soundService';
import { t, type LangCode } from '../data/translations';
import styles from './CatalogPage.module.css';

export default function CatalogPage() {
    const navigate = useNavigate();
    const { name, role, logout, theme, toggleTheme, settings } = useUserStore();
    const lang = settings.language as LangCode;
    const completedModules = useSessionStore((s) => s.completedModules);

    const getDifficultyColor = (d: string) => {
        if (d === 'beginner') return 'badge-success';
        if (d === 'intermediate') return 'badge-cyan';
        return 'badge-danger';
    };

    const isCompleted = (moduleId: string) =>
        completedModules.some((m) => m.moduleId === moduleId);

    const getBestScore = (moduleId: string) => {
        const results = completedModules.filter((m) => m.moduleId === moduleId);
        if (results.length === 0) return null;
        return Math.max(...results.map((r) => Math.round((r.score / r.totalQuestions) * 100)));
    };

    return (
        <div className={styles.page}>
            {/* Header */}
            <header className={styles.header}>
                <div className={styles.headerLeft}>
                    <img
                        src="/labsafe_logo.png"
                        alt="LabSafe XR Logo"
                        style={{ height: '32px', width: 'auto' }}
                    />
                    <span className={styles.brandText}>LabSafe XR</span>
                </div>
                <div className={styles.headerRight}>
                    <span className={styles.userName}>
                        {role === 'teacher' ? '🎓' : '🧑‍🔬'} {name || 'Guest'}
                    </span>
                    <button className="btn btn-ghost btn-sm" onClick={() => { playButton(); toggleTheme(); }} title="Toggle theme">
                        {theme === 'dark' ? '☀️' : '🌙'}
                    </button>
                    {role === 'teacher' && (
                        <button className="btn btn-ghost btn-sm" onClick={() => { playClick(); navigate('/teacher'); }}>
                            {t('catalog.dashboard', lang)}
                        </button>
                    )}
                    <button className="btn btn-ghost btn-sm" onClick={() => { playClick(); navigate('/profile'); }}>
                        {t('catalog.settings', lang)}
                    </button>
                    <button className="btn btn-ghost btn-sm" onClick={() => { playButton(); logout(); navigate('/'); }}>
                        {t('catalog.logout', lang)}
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <main className={styles.main}>
                <div className={styles.hero}>
                    <h1 className="animate-fade-in-up">{t('catalog.title', lang)}</h1>
                    <p className="animate-fade-in-up delay-1">
                        {t('catalog.subtitle', lang)}
                    </p>
                </div>

                {/* Stats */}
                <div className={`${styles.stats} animate-fade-in-up delay-2`}>
                    <div className={styles.statCard}>
                        <span className={styles.statValue}>{labModules.length}</span>
                        <span className={styles.statLabel}>{t('catalog.available', lang)}</span>
                    </div>
                    <div className={styles.statCard}>
                        <span className={styles.statValue}>{completedModules.length}</span>
                        <span className={styles.statLabel}>{t('catalog.completed', lang)}</span>
                    </div>
                    <div className={styles.statCard}>
                        <span className={styles.statValue}>
                            {completedModules.length > 0
                                ? Math.round(
                                    completedModules.reduce((acc, m) => acc + (m.score / m.totalQuestions) * 100, 0) /
                                    completedModules.length
                                ) + '%'
                                : '—'}
                        </span>
                        <span className={styles.statLabel}>{t('catalog.avgScore', lang)}</span>
                    </div>
                </div>

                {/* Module Grid */}
                <div className={styles.moduleGrid}>
                    {labModules.map((mod, i) => {
                        const best = getBestScore(mod.id);
                        const completed = isCompleted(mod.id);
                        return (
                            <button
                                key={mod.id}
                                className={`${styles.moduleCard} animate-fade-in-up delay-${i + 2}`}
                                onClick={() => { playClick(); navigate(`/lesson/${mod.id}`); }}
                                id={`module-${mod.id}`}
                            >
                                {completed && (
                                    <div className={styles.completedBadge}>
                                        ✓ {t('catalog.completed', lang)}
                                    </div>
                                )}
                                <div className={styles.moduleIcon}>{mod.icon}</div>
                                <div className={styles.moduleContent}>
                                    <div className={styles.moduleMeta}>
                                        <span className={`badge ${getDifficultyColor(mod.difficulty)}`}>
                                            {mod.difficulty}
                                        </span>
                                        <span className={styles.moduleDuration}>⏱ {mod.duration}</span>
                                        <span className={`badge badge-cyan`}>{mod.xrType}</span>
                                    </div>
                                    <h3>{mod.title}</h3>
                                    <p className={styles.moduleSubtitle}>{mod.subtitle}</p>
                                    <p className={styles.moduleDesc}>{mod.description.slice(0, 120)}...</p>
                                    {best !== null && (
                                        <div className={styles.scoreBar}>
                                            <div className={styles.scoreLabel}>Best: {best}%</div>
                                            <div className="progress-track">
                                                <div className="progress-fill" style={{ width: `${best}%` }} />
                                            </div>
                                        </div>
                                    )}
                                    <div className={styles.objectives}>
                                        {mod.objectives.slice(0, 3).map((obj, j) => (
                                            <span key={j} className={styles.objective}>✦ {obj}</span>
                                        ))}
                                    </div>
                                </div>
                                <div className={styles.moduleArrow}>→</div>
                            </button>
                        );
                    })}
                </div>
            </main>
        </div>
    );
}
