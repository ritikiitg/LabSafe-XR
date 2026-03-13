import { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { moduleQuizzes } from '../data/quizzes';
import { useSessionStore } from '../stores/sessionStore';
import styles from './AssessmentPage.module.css';

export default function AssessmentPage() {
    const { moduleId } = useParams();
    const navigate = useNavigate();
    const { setAssessmentAnswer, finishAssessment, assessmentAnswers } = useSessionStore();

    const quiz = moduleQuizzes.find((q) => q.moduleId === moduleId);
    const [currentQ, setCurrentQ] = useState(0);
    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [showFeedback, setShowFeedback] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const questions = useMemo(() => quiz?.questions || [], [quiz]);
    const question = questions[currentQ];

    if (!quiz || !question) {
        return (
            <div style={{ padding: '2rem', textAlign: 'center' }}>
                <h2>No quiz found</h2>
                <button className="btn btn-primary" onClick={() => navigate('/catalog')}>Back</button>
            </div>
        );
    }

    const handleSelect = (index: number) => {
        if (showFeedback) return;
        setSelectedOption(index);
    };

    const handleSubmitAnswer = () => {
        if (selectedOption === null) return;
        setAssessmentAnswer(currentQ, question.options[selectedOption]);
        setShowFeedback(true);
    };

    const handleNext = () => {
        setShowFeedback(false);
        setSelectedOption(null);

        if (currentQ + 1 >= questions.length) {
            // Calculate score
            let score = 0;
            const conceptScores: Record<string, number> = {};
            const conceptCounts: Record<string, number> = {};

            questions.forEach((q, i) => {
                const userAnswer = assessmentAnswers[i] || '';
                const isCorrect = userAnswer === q.options[q.correctIndex] ||
                    (i === currentQ && selectedOption === q.correctIndex);

                if (!conceptScores[q.concept]) {
                    conceptScores[q.concept] = 0;
                    conceptCounts[q.concept] = 0;
                }
                conceptCounts[q.concept]++;

                if (isCorrect || (i === currentQ && selectedOption === q.correctIndex)) {
                    score++;
                    conceptScores[q.concept]++;
                }
            });

            // Check current question
            if (selectedOption === question.correctIndex) {
                score = Math.max(score, 1); // At least count current
            }

            // Convert to percentages
            Object.keys(conceptScores).forEach((key) => {
                conceptScores[key] = Math.round((conceptScores[key] / conceptCounts[key]) * 100);
            });

            finishAssessment(score, questions.length, conceptScores);
            setSubmitted(true);
            setTimeout(() => navigate(`/results/${moduleId}`), 1500);
        } else {
            setCurrentQ(currentQ + 1);
        }
    };

    const isCorrect = selectedOption === question.correctIndex;
    const progressPct = ((currentQ + (showFeedback ? 1 : 0)) / questions.length) * 100;

    if (submitted) {
        return (
            <div className={styles.page}>
                <div className={styles.submitted}>
                    <div className={styles.doneIcon}>✅</div>
                    <h2>Assessment Complete!</h2>
                    <p>Calculating your results...</p>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.page}>
            <div className={styles.container}>
                {/* Header */}
                <div className={styles.header}>
                    <h2>Safety Assessment</h2>
                    <div className={styles.progress}>
                        <span className={styles.progressLabel}>
                            Question {currentQ + 1} of {questions.length}
                        </span>
                        <div className="progress-track">
                            <div className="progress-fill" style={{ width: `${progressPct}%` }} />
                        </div>
                    </div>
                </div>

                {/* Question Card */}
                <div className={`${styles.questionCard} animate-fade-in-up`} key={currentQ}>
                    <div className={styles.conceptBadge}>
                        <span className="badge badge-cyan">{question.concept}</span>
                    </div>

                    <h3 className={styles.questionText}>{question.question}</h3>

                    <div className={styles.options}>
                        {question.options.map((opt, i) => {
                            let optionClass = styles.option;
                            if (showFeedback) {
                                if (i === question.correctIndex) optionClass += ` ${styles.correct}`;
                                else if (i === selectedOption) optionClass += ` ${styles.incorrect}`;
                            } else if (i === selectedOption) {
                                optionClass += ` ${styles.selected}`;
                            }

                            return (
                                <button
                                    key={i}
                                    className={optionClass}
                                    onClick={() => handleSelect(i)}
                                    disabled={showFeedback}
                                >
                                    <span className={styles.optionLetter}>
                                        {String.fromCharCode(65 + i)}
                                    </span>
                                    <span className={styles.optionText}>{opt}</span>
                                    {showFeedback && i === question.correctIndex && (
                                        <span className={styles.checkMark}>✓</span>
                                    )}
                                    {showFeedback && i === selectedOption && i !== question.correctIndex && (
                                        <span className={styles.crossMark}>✗</span>
                                    )}
                                </button>
                            );
                        })}
                    </div>

                    {/* Feedback */}
                    {showFeedback && (
                        <div className={`${styles.feedback} ${isCorrect ? styles.feedbackCorrect : styles.feedbackWrong} animate-fade-in-up`}>
                            <h4>{isCorrect ? '✓ Correct!' : '✗ Incorrect'}</h4>
                            <p>{question.explanation}</p>
                        </div>
                    )}

                    {/* Actions */}
                    <div className={styles.actions}>
                        {!showFeedback ? (
                            <button
                                className="btn btn-primary btn-lg"
                                onClick={handleSubmitAnswer}
                                disabled={selectedOption === null}
                            >
                                Submit Answer
                            </button>
                        ) : (
                            <button
                                className="btn btn-primary btn-lg"
                                onClick={handleNext}
                            >
                                {currentQ + 1 >= questions.length ? 'See Results' : 'Next Question →'}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
