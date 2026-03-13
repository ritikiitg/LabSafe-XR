import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../stores/userStore';
import { playButton } from '../services/soundService';
import { t, type LangCode } from '../data/translations';
import styles from './RoleSelectPage.module.css';

export default function RoleSelectPage() {
    const navigate = useNavigate();
    const setRole = useUserStore((s) => s.setRole);
    const lang = useUserStore((s) => s.settings.language) as LangCode;

    const handleRole = (role: 'student' | 'teacher') => {
        playButton();
        setRole(role);
        navigate('/access');
    };

    return (
        <div className={styles.page}>
            {/* Animated particles */}
            <div className="particles-bg">
                {Array.from({ length: 25 }).map((_, i) => (
                    <div
                        key={i}
                        className="particle"
                        style={{
                            left: `${Math.random() * 100}%`,
                            animationDuration: `${8 + Math.random() * 12}s`,
                            animationDelay: `${Math.random() * 5}s`,
                            width: `${2 + Math.random() * 3}px`,
                            height: `${2 + Math.random() * 3}px`,
                            background: i % 3 === 0 ? 'var(--accent-secondary)' : i % 3 === 1 ? 'var(--premium)' : 'var(--accent-primary)',
                        }}
                    />
                ))}
            </div>

            <div className={styles.content}>
                {/* Logo & Brand */}
                <div className={`${styles.brand} animate-fade-in-up`}>
                    <img
                        src="/labsafe_logo.png"
                        alt="LabSafe XR Logo"
                        style={{ width: '120px', height: 'auto', marginBottom: 'var(--space-4)' }}
                    />
                    <h1 className={styles.title}>
                        Lab<span className={styles.highlight}>Safe</span> XR
                    </h1>
                    <p className={styles.subtitle}>
                        {t('role.subtitle', lang)}
                    </p>
                </div>

                {/* Role Cards */}
                <div className={styles.roleCards}>
                    <button
                        className={`${styles.roleCard} animate-fade-in-up delay-2`}
                        onClick={() => handleRole('student')}
                        id="role-student"
                    >
                        <div className={styles.roleIcon}>
                            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                                <circle cx="24" cy="16" r="8" stroke="#36D9FF" strokeWidth="2" fill="rgba(54,217,255,0.1)" />
                                <path d="M12 40C12 33.4 17.4 28 24 28C30.6 28 36 33.4 36 40" stroke="#36D9FF" strokeWidth="2" fill="none" />
                                <path d="M24 8L20 14H28L24 8Z" fill="#36D9FF" opacity="0.5" />
                            </svg>
                        </div>
                        <h3>{t('role.student', lang)}</h3>
                        <p>{t('role.student.desc', lang)}</p>
                        <div className={styles.roleFeatures}>
                            <span>🧪 Interactive Labs</span>
                            <span>📊 Skill Assessment</span>
                            <span>🏆 Earn Badges</span>
                        </div>
                    </button>

                    <button
                        className={`${styles.roleCard} animate-fade-in-up delay-3`}
                        onClick={() => handleRole('teacher')}
                        id="role-teacher"
                    >
                        <div className={styles.roleIcon}>
                            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                                <rect x="10" y="8" width="28" height="20" rx="3" stroke="#5B7CFF" strokeWidth="2" fill="rgba(91,124,255,0.1)" />
                                <line x1="18" y1="14" x2="30" y2="14" stroke="#5B7CFF" strokeWidth="1.5" opacity="0.6" />
                                <line x1="18" y1="18" x2="26" y2="18" stroke="#5B7CFF" strokeWidth="1.5" opacity="0.4" />
                                <line x1="18" y1="22" x2="28" y2="22" stroke="#5B7CFF" strokeWidth="1.5" opacity="0.3" />
                                <path d="M16 34L24 30L32 34" stroke="#5B7CFF" strokeWidth="2" fill="none" />
                                <circle cx="24" cy="36" r="4" stroke="#5B7CFF" strokeWidth="2" fill="rgba(91,124,255,0.1)" />
                            </svg>
                        </div>
                        <h3>{t('role.teacher', lang)}</h3>
                        <p>{t('role.teacher.desc', lang)}</p>
                        <div className={styles.roleFeatures}>
                            <span>📈 Analytics Dashboard</span>
                            <span>👥 Class Management</span>
                            <span>📋 Reports</span>
                        </div>
                    </button>
                </div>

                {/* Footer */}
                <p className={`${styles.footer} animate-fade-in-up delay-4`}>
                    {t('role.footer', lang)}
                </p>
            </div>
        </div>
    );
}
