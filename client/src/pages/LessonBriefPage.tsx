import { useParams, useNavigate } from 'react-router-dom';
import { labModules } from '../data/modules';
import { useSessionStore } from '../stores/sessionStore';
import styles from './LessonBriefPage.module.css';

export default function LessonBriefPage() {
    const { moduleId } = useParams();
    const navigate = useNavigate();
    const startSession = useSessionStore((s) => s.startSession);

    const mod = labModules.find((m) => m.id === moduleId);
    if (!mod) {
        return (
            <div className={styles.page}>
                <div className={styles.notFound}>
                    <h2>Module Not Found</h2>
                    <button className="btn btn-primary" onClick={() => navigate('/catalog')}>
                        Back to Catalog
                    </button>
                </div>
            </div>
        );
    }

    const handleStartXR = () => {
        startSession(mod.id, mod.steps.length);
        navigate(`/xr/${mod.id}`);
    };

    return (
        <div className={styles.page}>
            <div className={styles.container}>
                {/* Back */}
                <button className="btn btn-ghost" onClick={() => navigate('/catalog')}>
                    ← Back to Modules
                </button>

                {/* Hero */}
                <div className={`${styles.hero} animate-fade-in-up`}>
                    <div className={styles.heroIcon}>{mod.icon}</div>
                    <div>
                        <div className={styles.metaRow}>
                            <span className={`badge badge-cyan`}>{mod.xrType}</span>
                            <span className={`badge ${mod.difficulty === 'intermediate' ? 'badge-cyan' : 'badge-danger'}`}>
                                {mod.difficulty}
                            </span>
                            <span className={styles.duration}>⏱ {mod.duration}</span>
                        </div>
                        <h1>{mod.title}</h1>
                        <p className={styles.subtitle}>{mod.subtitle}</p>
                    </div>
                </div>

                <div className={styles.grid}>
                    {/* Left Column */}
                    <div className={`${styles.leftCol} animate-fade-in-up delay-1`}>
                        {/* Description */}
                        <div className={styles.section}>
                            <h4>About This Module</h4>
                            <p>{mod.description}</p>
                        </div>

                        {/* Objectives */}
                        <div className={styles.section}>
                            <h4>Learning Objectives</h4>
                            <ul className={styles.objectiveList}>
                                {mod.objectives.map((obj, i) => (
                                    <li key={i}>
                                        <span className={styles.checkIcon}>◆</span>
                                        {obj}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Steps Preview */}
                        <div className={styles.section}>
                            <h4>Lab Steps ({mod.steps.length} steps)</h4>
                            <div className={styles.stepsList}>
                                {mod.steps.map((step, i) => (
                                    <div key={i} className={styles.stepPreview}>
                                        <span className={styles.stepNum}>{i + 1}</span>
                                        <div>
                                            <span className={styles.stepTitle}>{step.title}</span>
                                            {step.safetyNote && (
                                                <span className={styles.safetyTag}>⚠ Safety Critical</span>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className={`${styles.rightCol} animate-fade-in-up delay-2`}>
                        {/* Safety Warnings */}
                        <div className={styles.warningCard}>
                            <h4>⚠ Safety Warnings</h4>
                            <ul className={styles.warningList}>
                                {mod.safetyWarnings.map((w, i) => (
                                    <li key={i}>{w}</li>
                                ))}
                            </ul>
                        </div>

                        {/* Prerequisites */}
                        <div className={styles.section}>
                            <h4>Prerequisites</h4>
                            <ul className={styles.prereqList}>
                                {mod.prerequisites.map((p, i) => (
                                    <li key={i}>{p}</li>
                                ))}
                            </ul>
                        </div>

                        {/* What You'll Be Assessed On */}
                        <div className={styles.section}>
                            <h4>Assessment Concepts</h4>
                            <div className={styles.conceptTags}>
                                {mod.concepts.map((c, i) => (
                                    <span key={i} className="badge badge-cyan">{c}</span>
                                ))}
                            </div>
                        </div>

                        {/* CTA */}
                        <button
                            className={`btn btn-primary btn-lg ${styles.startBtn}`}
                            onClick={handleStartXR}
                            id="btn-start-xr"
                        >
                            <span className={styles.startIcon}>🥽</span>
                            Enter XR Lab
                        </button>
                        <p className={styles.startNote}>
                            Desktop mode by default. Toggle VR inside the lab if you have a headset.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
