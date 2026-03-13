import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../stores/userStore';
import { useSessionStore } from '../stores/sessionStore';
import { playButton, playClick } from '../services/soundService';
import { t, type LangCode } from '../data/translations';
import styles from './ProfilePage.module.css';

export default function ProfilePage() {
    const navigate = useNavigate();
    const { name, role, isGuest, settings, updateSettings, logout, theme, toggleTheme } = useUserStore();
    const lang = settings.language as LangCode;
    const completedModules = useSessionStore((s) => s.completedModules);

    const totalScore = completedModules.reduce((a, m) => a + m.score, 0);
    const totalQuestions = completedModules.reduce((a, m) => a + m.totalQuestions, 0);
    const avgPct = totalQuestions > 0 ? Math.round((totalScore / totalQuestions) * 100) : 0;

    return (
        <div className={styles.page}>
            <div className={styles.container}>
                {/* Back */}
                <button className="btn btn-ghost" onClick={() => { playClick(); navigate('/catalog'); }}>
                    {t('lesson.backToModules', lang)}
                </button>

                <h1 className={styles.title}>{t('profile.title', lang)}</h1>

                <div className={styles.grid}>
                    {/* Profile Card */}
                    <div className={`${styles.card} animate-fade-in-up`}>
                        <div className={styles.avatar}>
                            {role === 'teacher' ? '🎓' : '🧑‍🔬'}
                        </div>
                        <h3>{name || 'Guest User'}</h3>
                        <p className={styles.roleLabel}>
                            {role === 'teacher' ? t('role.teacher', lang) : t('role.student', lang)}
                            {isGuest && ' (Guest)'}
                        </p>

                        <div className={styles.profileStats}>
                            <div className={styles.profileStat}>
                                <span className={styles.psValue}>{completedModules.length}</span>
                                <span className={styles.psLabel}>{t('profile.labsDone', lang)}</span>
                            </div>
                            <div className={styles.profileStat}>
                                <span className={styles.psValue}>{avgPct}%</span>
                                <span className={styles.psLabel}>{t('profile.avgScore', lang)}</span>
                            </div>
                            <div className={styles.profileStat}>
                                <span className={styles.psValue}>
                                    {completedModules.reduce((a, m) => a + m.hazardMistakes, 0)}
                                </span>
                                <span className={styles.psLabel}>{t('profile.mistakes', lang)}</span>
                            </div>
                        </div>
                    </div>

                    {/* Settings Card */}
                    <div className={`${styles.card} animate-fade-in-up delay-1`}>
                        <h3>{t('profile.settings', lang)}</h3>

                        <div className={styles.settingRow}>
                            <label>{t('profile.theme', lang)}</label>
                            <button
                                className={`btn btn-sm ${theme === 'dark' ? 'btn-secondary' : 'btn-primary'}`}
                                onClick={() => { playButton(); toggleTheme(); }}
                            >
                                {theme === 'dark' ? `🌙 ${t('common.dark', lang)}` : `☀️ ${t('common.light', lang)}`}
                            </button>
                        </div>

                        <div className={styles.settingRow}>
                            <label>{t('profile.textSize', lang)}</label>
                            <select
                                className="input"
                                value={settings.textSize}
                                onChange={(e) => { playClick(); updateSettings({ textSize: e.target.value as 'small' | 'medium' | 'large' }); }}
                            >
                                <option value="small">{t('common.small', lang)}</option>
                                <option value="medium">{t('common.medium', lang)}</option>
                                <option value="large">{t('common.large', lang)}</option>
                            </select>
                        </div>

                        <div className={styles.settingRow}>
                            <label>{t('profile.audio', lang)}</label>
                            <button
                                className={`btn btn-sm ${settings.audio ? 'btn-primary' : 'btn-secondary'}`}
                                onClick={() => { playButton(); updateSettings({ audio: !settings.audio }); }}
                            >
                                {settings.audio ? `🔊 ${t('common.on', lang)}` : `🔇 ${t('common.off', lang)}`}
                            </button>
                        </div>

                        <div className={styles.settingRow}>
                            <label>{t('profile.motionSensitivity', lang)}</label>
                            <select
                                className="input"
                                value={settings.motionSensitivity}
                                onChange={(e) => { playClick(); updateSettings({ motionSensitivity: e.target.value as 'low' | 'medium' | 'high' }); }}
                            >
                                <option value="low">{t('common.low', lang)}</option>
                                <option value="medium">{t('common.medium', lang)}</option>
                                <option value="high">{t('common.high', lang)}</option>
                            </select>
                        </div>

                        <div className={styles.settingRow}>
                            <label>{t('profile.highContrast', lang)}</label>
                            <button
                                className={`btn btn-sm ${settings.highContrast ? 'btn-primary' : 'btn-secondary'}`}
                                onClick={() => { playButton(); updateSettings({ highContrast: !settings.highContrast }); }}
                            >
                                {settings.highContrast ? t('common.on', lang) : t('common.off', lang)}
                            </button>
                        </div>

                        <div className={styles.settingRow}>
                            <label>{t('profile.language', lang)}</label>
                            <select
                                className="input"
                                value={settings.language}
                                onChange={(e) => { playClick(); updateSettings({ language: e.target.value }); }}
                            >
                                <option value="en">English</option>
                                <option value="es">Español</option>
                                <option value="fr">Français</option>
                                <option value="de">Deutsch</option>
                                <option value="zh">中文</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Completed Modules */}
                {completedModules.length > 0 && (
                    <div className={`${styles.historySection} animate-fade-in-up delay-2`}>
                        <h3>{t('profile.completedLabs', lang)}</h3>
                        <div className={styles.historyList}>
                            {completedModules.map((m, i) => (
                                <div key={i} className={styles.historyCard}>
                                    <div className={styles.historyInfo}>
                                        <span className={styles.historyTitle}>{m.moduleId.replace(/-/g, ' ')}</span>
                                        <span className={styles.historyDate}>
                                            {new Date(m.completedAt).toLocaleDateString()}
                                        </span>
                                    </div>
                                    <div className={styles.historyStats}>
                                        <span className={styles.historyScore}>
                                            {Math.round((m.score / m.totalQuestions) * 100)}%
                                        </span>
                                        <span className={styles.historyMeta}>
                                            ⚠ {m.hazardMistakes} · 💡 {m.hintsUsed}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Logout */}
                <div className={styles.logoutSection}>
                    <button
                        className="btn btn-danger"
                        onClick={() => { playButton(); logout(); navigate('/'); }}
                    >
                        {t('profile.logOut', lang)}
                    </button>
                </div>
            </div>
        </div>
    );
}
