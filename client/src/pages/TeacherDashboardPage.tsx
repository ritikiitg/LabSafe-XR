import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../stores/userStore';
import { useSessionStore } from '../stores/sessionStore';
import styles from './TeacherDashboardPage.module.css';

// Mock data for hackathon demo purposes
const MOCK_STUDENTS = [
    { name: 'Alex Johnson', score: 92, completed: 2, lastActive: '2 hours ago', hazards: 1 },
    { name: 'Sarah Williams', score: 85, completed: 2, lastActive: '1 day ago', hazards: 2 },
    { name: 'Michael Chen', score: 78, completed: 1, lastActive: '3 days ago', hazards: 4 },
    { name: 'Emily Davis', score: 96, completed: 2, lastActive: '4 hours ago', hazards: 0 },
    { name: 'James Wilson', score: 65, completed: 1, lastActive: '1 week ago', hazards: 6 }
];

export default function TeacherDashboardPage() {
    const navigate = useNavigate();
    const { name, logout, theme, toggleTheme } = useUserStore();
    const completedModules = useSessionStore((s) => s.completedModules);

    // If a real student plays, add their real stats to the mix for the demo
    const realStudentScore = completedModules.length > 0
        ? Math.round(completedModules.reduce((a, m) => a + (m.score / m.totalQuestions) * 100, 0) / completedModules.length)
        : null;

    const allStudents = [...MOCK_STUDENTS];
    if (realStudentScore !== null) {
        allStudents.unshift({
            name: 'Demo Student (You)',
            score: realStudentScore,
            completed: completedModules.length,
            lastActive: 'Just now',
            hazards: completedModules.reduce((a, m) => a + m.hazardMistakes, 0)
        });
    }

    const avgScore = Math.round(allStudents.reduce((a, s) => a + s.score, 0) / allStudents.length);
    const totalHazards = allStudents.reduce((a, s) => a + s.hazards, 0);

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
                    <span className={styles.brandText}>LabSafe XR | Teacher Portal</span>
                </div>
                <div className={styles.headerRight}>
                    <span className={styles.userName}>🎓 {name || 'Instructor'}</span>
                    <button className="btn btn-ghost btn-sm" onClick={toggleTheme} title="Toggle theme">
                        {theme === 'dark' ? '☀️' : '🌙'}
                    </button>
                    <button className="btn btn-ghost btn-sm" onClick={() => navigate('/catalog')}>
                        Catalog
                    </button>
                    <button className="btn btn-ghost btn-sm" onClick={() => { logout(); navigate('/'); }}>
                        Logout
                    </button>
                </div>
            </header>

            <main className={styles.main}>
                <div className={styles.hero}>
                    <h1 className="animate-fade-in-up">Class Analytics</h1>
                    <p className="animate-fade-in-up delay-1">
                        Monitor your students' safety performance and identify common hazards.
                    </p>
                </div>

                {/* Top Stats */}
                <div className={`${styles.stats} animate-fade-in-up delay-2`}>
                    <div className={styles.statCard}>
                        <div className={styles.statIcon}>👥</div>
                        <div className={styles.statInfo}>
                            <span className={styles.statValue}>{allStudents.length + 18}</span>
                            <span className={styles.statLabel}>Total Students</span>
                        </div>
                    </div>
                    <div className={styles.statCard}>
                        <div className={styles.statIcon}>📈</div>
                        <div className={styles.statInfo}>
                            <span className={styles.statValue}>{avgScore}%</span>
                            <span className={styles.statLabel}>Class Average</span>
                        </div>
                    </div>
                    <div className={styles.statCard}>
                        <div className={styles.statIcon}>⚠</div>
                        <div className={styles.statInfo}>
                            <span className={styles.statValue} style={{ color: 'var(--danger)' }}>{totalHazards}</span>
                            <span className={styles.statLabel}>Total Safety Hazards</span>
                        </div>
                    </div>
                </div>

                <div className={styles.grid}>
                    {/* Common Hazards Chart (Mock) */}
                    <div className={`${styles.card} animate-fade-in-up delay-3`}>
                        <h3>Most Common Mistakes</h3>
                        <div className={styles.barChart}>
                            <div className={styles.barRow}>
                                <div className={styles.barLabel}>Forgot PPE (Goggles/Gloves)</div>
                                <div className={styles.barTrack}>
                                    <div className={styles.barFill} style={{ width: '85%', background: 'var(--danger)' }}>12 incidents</div>
                                </div>
                            </div>
                            <div className={styles.barRow}>
                                <div className={styles.barLabel}>Poured Acid before Water</div>
                                <div className={styles.barTrack}>
                                    <div className={styles.barFill} style={{ width: '60%', background: 'var(--accent-secondary)' }}>8 incidents</div>
                                </div>
                            </div>
                            <div className={styles.barRow}>
                                <div className={styles.barLabel}>Improper Pipette Use</div>
                                <div className={styles.barTrack}>
                                    <div className={styles.barFill} style={{ width: '35%', background: 'var(--premium)' }}>5 incidents</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Needs Attention */}
                    <div className={`${styles.card} animate-fade-in-up delay-4`}>
                        <h3>Students Needing Attention</h3>
                        <div className={styles.attentionList}>
                            {allStudents.filter(s => s.score < 80).map((s, i) => (
                                <div key={i} className={styles.attentionItem}>
                                    <div className={styles.attName}>{s.name}</div>
                                    <div className={styles.attScore} style={{ color: 'var(--danger)' }}>{s.score}% (Score)</div>
                                    <button className="btn btn-secondary btn-sm">Review</button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Student Roster Table */}
                <div className={`${styles.card} ${styles.tableCard} animate-fade-in-up delay-5`}>
                    <h3>Recent Student Activity</h3>
                    <div className={styles.tableWrap}>
                        <table className={styles.table}>
                            <thead>
                                <tr>
                                    <th>Student Name</th>
                                    <th>Score</th>
                                    <th>Labs Completed</th>
                                    <th>Hazard Mistakes</th>
                                    <th>Last Active</th>
                                </tr>
                            </thead>
                            <tbody>
                                {allStudents.map((s, i) => (
                                    <tr key={i}>
                                        <td className={styles.fw500}>{s.name}</td>
                                        <td>
                                            <span className={`badge ${s.score >= 90 ? 'badge-success' : s.score >= 80 ? 'badge-cyan' : 'badge-danger'}`}>
                                                {s.score}%
                                            </span>
                                        </td>
                                        <td>{s.completed}/2</td>
                                        <td style={{ color: s.hazards > 0 ? 'var(--danger)' : 'var(--text-secondary)' }}>
                                            {s.hazards}
                                        </td>
                                        <td>{s.lastActive}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
}
