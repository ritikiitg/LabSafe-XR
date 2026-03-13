import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../stores/userStore';
import { playButton, playClick } from '../services/soundService';
import { t, type LangCode } from '../data/translations';
import styles from './AccessPage.module.css';

export default function AccessPage() {
    const navigate = useNavigate();
    const { loginAsGuest, login, role, settings } = useUserStore();
    const lang = settings.language as LangCode;
    const [mode, setMode] = useState<'choose' | 'login' | 'signup'>('choose');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [group, setGroup] = useState('');
    const [password, setPassword] = useState('');

    const handleGuest = () => {
        playButton();
        loginAsGuest();
        navigate('/catalog');
    };

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        playButton();
        login(name || 'Lab User', group);
        navigate('/catalog');
    };

    const handleSignup = (e: React.FormEvent) => {
        e.preventDefault();
        playButton();
        login(name, group);
        navigate('/catalog');
    };

    if (mode === 'choose') {
        return (
            <div className={styles.page}>
                <div className={styles.container}>
                    <div className={`${styles.card} animate-scale-in`}>
                        <div className={styles.roleTag}>
                            {role === 'teacher' ? `🎓 ${t('role.teacher', lang)}` : `🧑‍🔬 ${t('role.student', lang)}`}
                        </div>
                        <h2>{t('access.welcome', lang)}</h2>
                        <p className={styles.description}>
                            {t('access.choose', lang)}
                        </p>

                        <button
                            className={`btn btn-primary btn-lg ${styles.guestBtn}`}
                            onClick={handleGuest}
                            id="btn-guest"
                        >
                            <span className={styles.btnIcon}>🚀</span>
                            {t('access.guest', lang)}
                        </button>
                        <p className={styles.guestNote}>{t('access.guest.note', lang)}</p>

                        <div className={styles.divider}>
                            <span>{t('access.or', lang)}</span>
                        </div>

                        <div className={styles.authButtons}>
                            <button
                                className="btn btn-secondary"
                                onClick={() => { playClick(); setMode('login'); }}
                                id="btn-login"
                            >
                                {t('access.login', lang)}
                            </button>
                            <button
                                className="btn btn-outline"
                                onClick={() => { playClick(); setMode('signup'); }}
                                id="btn-signup"
                            >
                                {t('access.signup', lang)}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.page}>
            <div className={styles.container}>
                <div className={`${styles.card} animate-scale-in`}>
                    <button
                        className={`btn btn-ghost ${styles.backBtn}`}
                        onClick={() => { playClick(); setMode('choose'); }}
                    >
                        ← Back
                    </button>

                    <h2>{mode === 'login' ? t('access.welcomeBack', lang) : t('access.createAccount', lang)}</h2>
                    <p className={styles.description}>
                        {mode === 'login'
                            ? 'Sign in to access your progress and certificates'
                            : 'Join LabSafe XR to track your learning journey'}
                    </p>

                    <form onSubmit={mode === 'login' ? handleLogin : handleSignup} className={styles.form}>
                        {mode === 'signup' && (
                            <div className={styles.field}>
                                <label htmlFor="name">Full Name</label>
                                <input
                                    id="name"
                                    className="input"
                                    type="text"
                                    placeholder="Your name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </div>
                        )}

                        <div className={styles.field}>
                            <label htmlFor="email">Email</label>
                            <input
                                id="email"
                                className="input"
                                type="email"
                                placeholder="you@university.edu"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className={styles.field}>
                            <label htmlFor="password">Password</label>
                            <input
                                id="password"
                                className="input"
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        {mode === 'signup' && (
                            <div className={styles.field}>
                                <label htmlFor="group">Class / Group (optional)</label>
                                <input
                                    id="group"
                                    className="input"
                                    type="text"
                                    placeholder="e.g. Chemistry 101"
                                    value={group}
                                    onChange={(e) => setGroup(e.target.value)}
                                />
                            </div>
                        )}

                        <button className="btn btn-primary btn-lg w-full" type="submit">
                            {mode === 'login' ? t('access.signIn', lang) : t('access.createAccount', lang)}
                        </button>
                    </form>

                    <p className={styles.switchMode}>
                        {mode === 'login' ? (
                            <>Don't have an account? <button className={styles.linkBtn} onClick={() => { playClick(); setMode('signup'); }}>{t('access.signup', lang)}</button></>
                        ) : (
                            <>Already have an account? <button className={styles.linkBtn} onClick={() => { playClick(); setMode('login'); }}>{t('access.login', lang)}</button></>
                        )}
                    </p>
                </div>
            </div>
        </div>
    );
}
