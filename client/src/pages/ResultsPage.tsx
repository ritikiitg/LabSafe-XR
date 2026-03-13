import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { labModules } from '../data/modules';
import { useSessionStore } from '../stores/sessionStore';
import styles from './ResultsPage.module.css';

export default function ResultsPage() {
    const { moduleId } = useParams();
    const navigate = useNavigate();
    const {
        assessmentScore, hazardMistakes, hintsUsed, conceptScores,
        sessionStartTime, saveModuleResult, completedSteps
    } = useSessionStore();

    const mod = labModules.find((m) => m.id === moduleId);
    const quiz = useSessionStore.getState();
    const totalQuestions = Object.keys(quiz.assessmentAnswers).length || 7;
    const score = assessmentScore ?? 0;
    const scorePct = Math.round((score / totalQuestions) * 100);
    const timeSpent = sessionStartTime ? Math.floor((Date.now() - sessionStartTime) / 1000) : 0;
    const minutes = Math.floor(timeSpent / 60);
    const seconds = timeSpent % 60;

    const circumference = 2 * Math.PI * 70;
    const offset = circumference - (scorePct / 100) * circumference;

    // Save result on mount
    useEffect(() => {
        saveModuleResult();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const getGrade = () => {
        if (scorePct >= 90) return { grade: 'A+', label: 'Outstanding!', color: 'var(--success)' };
        if (scorePct >= 80) return { grade: 'A', label: 'Excellent!', color: 'var(--success)' };
        if (scorePct >= 70) return { grade: 'B', label: 'Good Work!', color: 'var(--accent-primary)' };
        if (scorePct >= 60) return { grade: 'C', label: 'Acceptable', color: 'var(--warning)' };
        return { grade: 'D', label: 'Needs Improvement', color: 'var(--danger)' };
    };

    const gradeInfo = getGrade();

    return (
        <div className={styles.page}>
            <div className={styles.container}>
                {/* Header */}
                <div className={`${styles.header} animate-fade-in-up`}>
                    <h1>Lab Results</h1>
                    <p>{mod?.title || 'Lab Module'}</p>
                </div>

                {/* Score Ring */}
                <div className={`${styles.scoreSection} animate-scale-in delay-1`}>
                    <div className="score-ring">
                        <svg viewBox="0 0 160 160">
                            <defs>
                                <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor="#36D9FF" />
                                    <stop offset="100%" stopColor="#5B7CFF" />
                                </linearGradient>
                            </defs>
                            <circle className="ring-bg" cx="80" cy="80" r="70" />
                            <circle
                                className="ring-fill"
                                cx="80" cy="80" r="70"
                                strokeDasharray={circumference}
                                strokeDashoffset={offset}
                            />
                        </svg>
                        <div className="score-text">
                            <div className="score-value">{scorePct}%</div>
                            <div className="score-label">Score</div>
                        </div>
                    </div>
                    <div className={styles.gradeBox} style={{ borderColor: gradeInfo.color }}>
                        <span className={styles.gradeValue} style={{ color: gradeInfo.color }}>{gradeInfo.grade}</span>
                        <span className={styles.gradeLabel}>{gradeInfo.label}</span>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className={`${styles.statsGrid} animate-fade-in-up delay-2`}>
                    <div className={styles.statCard}>
                        <div className={styles.statIcon}>🎯</div>
                        <div className={styles.statValue}>{score}/{totalQuestions}</div>
                        <div className={styles.statLabel}>Correct Answers</div>
                    </div>
                    <div className={styles.statCard}>
                        <div className={styles.statIcon}>⚠️</div>
                        <div className={styles.statValue} style={{ color: hazardMistakes > 2 ? 'var(--danger)' : hazardMistakes > 0 ? 'var(--warning)' : 'var(--success)' }}>
                            {hazardMistakes}
                        </div>
                        <div className={styles.statLabel}>Hazard Mistakes</div>
                    </div>
                    <div className={styles.statCard}>
                        <div className={styles.statIcon}>💡</div>
                        <div className={styles.statValue}>{hintsUsed}</div>
                        <div className={styles.statLabel}>Hints Used</div>
                    </div>
                    <div className={styles.statCard}>
                        <div className={styles.statIcon}>⏱️</div>
                        <div className={styles.statValue}>{minutes}:{seconds.toString().padStart(2, '0')}</div>
                        <div className={styles.statLabel}>Time Spent</div>
                    </div>
                    <div className={styles.statCard}>
                        <div className={styles.statIcon}>🧪</div>
                        <div className={styles.statValue}>{completedSteps.length}/{mod?.steps.length || 8}</div>
                        <div className={styles.statLabel}>Steps Completed</div>
                    </div>
                    <div className={styles.statCard}>
                        <div className={styles.statIcon}>🏆</div>
                        <div className={styles.statValue} style={{ color: 'var(--premium)' }}>
                            {scorePct >= 80 && hazardMistakes <= 1 ? 'Yes!' : 'Not Yet'}
                        </div>
                        <div className={styles.statLabel}>Safety Badge</div>
                    </div>
                </div>

                {/* Concept Breakdown */}
                <div className={`${styles.conceptSection} animate-fade-in-up delay-3`}>
                    <h3>Concept Breakdown</h3>
                    <div className={styles.conceptList}>
                        {Object.entries(conceptScores).map(([concept, pct]) => (
                            <div key={concept} className={styles.conceptRow}>
                                <div className={styles.conceptInfo}>
                                    <span className={styles.conceptName}>{concept}</span>
                                    <span className={styles.conceptPct} style={{
                                        color: pct >= 80 ? 'var(--success)' : pct >= 50 ? 'var(--warning)' : 'var(--danger)'
                                    }}>
                                        {pct}%
                                    </span>
                                </div>
                                <div className="progress-track">
                                    <div
                                        className="progress-fill"
                                        style={{
                                            width: `${pct}%`,
                                            background: pct >= 80 ? 'var(--gradient-success)' : pct >= 50 ? 'var(--warning)' : 'var(--gradient-danger)',
                                        }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Actions */}
                <div className={`${styles.actions} animate-fade-in-up delay-4`}>
                    <button
                        className="btn btn-outline btn-lg"
                        onClick={() => navigate(`/lesson/${moduleId}`)}
                    >
                        🔄 Retry Lab
                    </button>
                    <button
                        className="btn btn-primary btn-lg"
                        onClick={() => navigate('/catalog')}
                    >
                        📚 More Modules
                    </button>
                </div>
            </div>
        </div>
    );
}
