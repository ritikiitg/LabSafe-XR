import { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { labModules } from '../data/modules';
import { useSessionStore } from '../stores/sessionStore';
import { getAIHint } from '../services/aiService';
import { playClick } from '../services/soundService';
import styles from './XRSessionPage.module.css';

// Chemistry lab scene objects — spaced out to avoid label overlap
const chemLabObjects = [
    { id: 'safety-goggles', name: 'Goggles', pos: '-1.6 1.2 -2', color: '#36D9FF', shape: 'box', scale: '0.3 0.15 0.15', action: 'Wear PPE' },
    { id: 'acid-bottle', name: 'Acid Bottle', pos: '-0.7 1.15 -2', color: '#FF4D6A', shape: 'cylinder', scale: '0.12 0.35 0.12', action: 'Read Label' },
    { id: 'burette', name: 'Burette', pos: '0.1 1.5 -2.2', color: '#A9B4CC', shape: 'cylinder', scale: '0.05 0.8 0.05', action: 'Set Up' },
    { id: 'pipette', name: 'Pipette', pos: '1.1 1.15 -2', color: '#F5F8FF', shape: 'cylinder', scale: '0.03 0.5 0.03', action: 'Measure Acid' },
    { id: 'indicator', name: 'Indicator', pos: '1.8 1.1 -2', color: '#D4AF37', shape: 'cylinder', scale: '0.08 0.2 0.08', action: 'Add Drops' },
    { id: 'stopcock', name: 'Stopcock', pos: '0.1 0.95 -1.7', color: '#5B7CFF', shape: 'sphere', scale: '0.1 0.1 0.1', action: 'Titrate' },
    { id: 'burette-reading', name: 'Scale', pos: '0.6 1.3 -1.7', color: '#2EE89A', shape: 'box', scale: '0.15 0.1 0.08', action: 'Record Data' },
    { id: 'waste-container', name: 'Waste Bin', pos: '-1.6 0.6 -2.5', color: '#FFB833', shape: 'box', scale: '0.4 0.5 0.3', action: 'Dispose' },
];

const elecLabObjects = [
    { id: 'workbench', name: 'Workbench', pos: '0 0.8 -2.8', color: '#7D88A3', shape: 'box', scale: '3 0.08 1.2', action: 'Inspect' },
    { id: 'insulated-gloves', name: 'Gloves', pos: '-1.8 1.1 -2', color: '#FFB833', shape: 'box', scale: '0.3 0.2 0.15', action: 'Wear PPE' },
    { id: 'multimeter', name: 'Multimeter', pos: '-1 1.15 -2', color: '#FF4D6A', shape: 'box', scale: '0.2 0.3 0.1', action: 'Verify 0V' },
    { id: 'breadboard', name: 'Breadboard', pos: '0 1.05 -2.2', color: '#F5F8FF', shape: 'box', scale: '0.5 0.05 0.3', action: 'Assemble' },
    { id: 'schematic', name: 'Schematic', pos: '0.8 1.03 -1.7', color: '#D4AF37', shape: 'box', scale: '0.4 0.01 0.3', action: 'Verify' },
    { id: 'power-supply', name: 'Power Unit', pos: '1.6 1.15 -2.2', color: '#5B7CFF', shape: 'box', scale: '0.35 0.3 0.25', action: 'Power On' },
    { id: 'multimeter-probe', name: 'Probe', pos: '-0.4 1.1 -1.7', color: '#FF6B8A', shape: 'cylinder', scale: '0.03 0.3 0.03', action: 'Measure' },
    { id: 'power-switch', name: 'Switch', pos: '1.6 1.4 -1.7', color: '#2EE89A', shape: 'sphere', scale: '0.08 0.08 0.08', action: 'Shut Down' },
];

export default function XRSessionPage() {
    const { moduleId } = useParams();
    const navigate = useNavigate();
    const { currentStep, completedSteps, hazardMistakes, hintsUsed, isPaused,
        completeStep, addHazardMistake, addHintUsed, togglePause } = useSessionStore();

    const mod = labModules.find((m) => m.id === moduleId);
    const [hazardAlert, setHazardAlert] = useState<string | null>(null);
    const [aiHint, setAiHint] = useState<string | null>(null);
    const [loadingHint, setLoadingHint] = useState(false);
    const [vrMode, setVrMode] = useState(false);
    const [highlightedObj, setHighlightedObj] = useState<string | null>(null);
    const [successFlash, setSuccessFlash] = useState(false);
    const sceneRef = useRef<HTMLDivElement>(null);
    const [aframeLoaded, setAframeLoaded] = useState(false);

    const objects = moduleId === 'electrical-safety' ? elecLabObjects : chemLabObjects;

    // Load A-Frame dynamically
    useEffect(() => {
        if (document.querySelector('script[src*="aframe"]')) {
            setAframeLoaded(true);
            return;
        }
        const script = document.createElement('script');
        script.src = 'https://aframe.io/releases/1.6.0/aframe.min.js';
        script.onload = () => setAframeLoaded(true);
        document.head.appendChild(script);
    }, []);

    // Highlight the current target object
    useEffect(() => {
        if (mod && currentStep < mod.steps.length) {
            setHighlightedObj(mod.steps[currentStep].objectId);
        }
    }, [currentStep, mod]);

    const handleObjectClick = useCallback((objectId: string) => {
        playClick();
        if (!mod || isPaused || currentStep >= mod.steps.length) return;

        const step = mod.steps[currentStep];

        if (objectId === step.objectId) {
            // Correct!
            setSuccessFlash(true);
            setTimeout(() => setSuccessFlash(false), 800);
            completeStep(currentStep);
            setHazardAlert(null);
            setAiHint(null);

            if (currentStep + 1 >= mod.steps.length) {
                setTimeout(() => navigate(`/assessment/${mod.id}`), 1500);
            }
        } else {
            // Wrong — hazard!
            const wrongStep = mod.steps.find(s => s.objectId === objectId);
            addHazardMistake();
            setHazardAlert(
                step.hazardIfWrong || `Wrong object! You need to: ${step.instruction}`
            );
            if (wrongStep) {
                setHazardAlert(
                    step.hazardIfWrong || `That's the ${wrongStep.title}, but you should ${step.instruction}`
                );
            }
        }
    }, [mod, currentStep, isPaused, completeStep, addHazardMistake, navigate]);

    const handleHint = async () => {
        if (!mod) return;
        setLoadingHint(true);
        addHintUsed();
        const step = mod.steps[currentStep];
        const hint = await getAIHint(step.title, step.instruction, mod.title);
        setAiHint(hint);
        setLoadingHint(false);
    };

    const handleVRToggle = () => {
        setVrMode(!vrMode);
        const scene = document.querySelector('a-scene') as HTMLElement & { enterVR?: () => void; exitVR?: () => void };
        if (scene) {
            if (!vrMode && scene.enterVR) {
                scene.enterVR();
            } else if (vrMode && scene.exitVR) {
                scene.exitVR();
            }
        }
    };

    if (!mod) {
        return (
            <div style={{ padding: '2rem', textAlign: 'center' }}>
                <h2>Module not found</h2>
                <button className="btn btn-primary" onClick={() => navigate('/catalog')}>Back</button>
            </div>
        );
    }

    const step = currentStep < mod.steps.length ? mod.steps[currentStep] : null;
    const allDone = currentStep >= mod.steps.length;
    const progressPct = (completedSteps.length / mod.steps.length) * 100;

    return (
        <div className={styles.page}>
            {/* Success Flash Overlay */}
            {successFlash && <div className={styles.successFlash} />}

            {/* Top Bar */}
            <div className={styles.topBar}>
                <div className={styles.topLeft}>
                    <button className="btn btn-ghost btn-sm" onClick={() => navigate('/catalog')}>
                        ✕ Exit
                    </button>
                    <span className={styles.labTitle}>{mod.icon} {mod.title}</span>
                </div>
                <div className={styles.topRight}>
                    <span className={styles.stepCounter}>
                        Step {Math.min(currentStep + 1, mod.steps.length)} / {mod.steps.length}
                    </span>
                    <div className={styles.miniProgress}>
                        <div className={styles.miniProgressFill} style={{ width: `${progressPct}%` }} />
                    </div>
                </div>
            </div>

            <div className={styles.mainArea}>
                {/* 3D Scene */}
                <div className={`xr-scene-container ${styles.sceneWrap}`} ref={sceneRef}>
                    {aframeLoaded ? (
                        <a-scene
                            embedded
                            vr-mode-ui={`enabled: ${vrMode}`}
                            renderer="antialias: true; colorManagement: true"
                            style={{ width: '100%', height: '100%' }}
                        >
                            {/* Lighting */}
                            <a-light type="ambient" color="#667799" intensity="0.5" />
                            <a-light type="directional" color="#FFFFFF" intensity="0.8" position="2 4 1" />
                            <a-light type="point" color="#36D9FF" intensity="0.3" position="0 3 -2" />

                            {/* Room */}
                            <a-sky color="#0E1424" />
                            {/* Floor */}
                            <a-plane rotation="-90 0 0" width="8" height="8" color="#151D31" />
                            {/* Back wall */}
                            <a-plane position="0 2 -3.5" width="8" height="4" color="#0E1424" />
                            {/* Side walls */}
                            <a-plane position="-4 2 0" rotation="0 90 0" width="8" height="4" color="#0E1424" opacity="0.8" />
                            <a-plane position="4 2 0" rotation="0 -90 0" width="8" height="4" color="#0E1424" opacity="0.8" />

                            {/* Lab bench */}
                            <a-box position="0 0.75 -2" width="4" height="0.08" depth="1" color="#1B2640" />
                            {/* Bench legs */}
                            <a-box position="-1.9 0.375 -1.6" width="0.08" height="0.75" depth="0.08" color="#151D31" />
                            <a-box position="1.9 0.375 -1.6" width="0.08" height="0.75" depth="0.08" color="#151D31" />
                            <a-box position="-1.9 0.375 -2.4" width="0.08" height="0.75" depth="0.08" color="#151D31" />
                            <a-box position="1.9 0.375 -2.4" width="0.08" height="0.75" depth="0.08" color="#151D31" />

                            {/* Safety poster on wall */}
                            <a-plane position="-1.5 2.2 -3.48" width="1" height="0.7" color="#151D31" />
                            <a-text value="SAFETY\nFIRST" position="-1.5 2.2 -3.47" align="center" color="#FF4D6A" width="1.5" />

                            {/* Emergency eyewash sign */}
                            <a-plane position="1.5 2.2 -3.48" width="0.6" height="0.4" color="#2EE89A" opacity="0.2" />
                            <a-text value="EYEWASH" position="1.5 2.2 -3.47" align="center" color="#2EE89A" width="1.5" />

                            {/* Conical flask (for chemistry) */}
                            {moduleId !== 'electrical-safety' && (
                                <a-cone position="0.6 1.05 -2" radius-bottom="0.12" radius-top="0.04" height="0.2" color="#A9B4CC" opacity="0.6" />
                            )}

                            {/* Lab objects */}
                            {objects.map((obj) => {
                                const isTarget = obj.id === highlightedObj;
                                const isCompleted = completedSteps.includes(
                                    mod.steps.findIndex((s) => s.objectId === obj.id)
                                );

                                const color = isCompleted
                                    ? '#2EE89A'
                                    : isTarget
                                        ? '#36D9FF'
                                        : obj.color;

                                const finalOpacity = isCompleted ? 0.5 : 1;

                                const geoType = obj.shape === 'cylinder'
                                    ? 'primitive: cylinder; height: 0.3; radius: 0.15'
                                    : obj.shape === 'sphere'
                                        ? 'primitive: sphere; radius: 0.15'
                                        : 'primitive: box';

                                const labelPos = obj.pos.split(' ').map((v, i) => i === 1 ? String(parseFloat(v) + 0.4) : v).join(' ');
                                const actionPos = obj.pos.split(' ').map((v, i) => i === 1 ? String(parseFloat(v) + 0.28) : v).join(' ');

                                return (
                                    <a-entity key={obj.id}>
                                        <a-entity
                                            geometry={geoType}
                                            position={obj.pos}
                                            scale={obj.scale}
                                            material={`color: ${color}; opacity: ${finalOpacity}`}
                                            class="clickable"
                                            data-object-id={obj.id}
                                            onClick={() => handleObjectClick(obj.id)}
                                            {...(isTarget && !isCompleted ? { animation: 'property: scale; dir: alternate; dur: 800; easing: easeInOutSine; loop: true; to: ' + obj.scale.split(' ').map(v => String(parseFloat(v) * 1.15)).join(' ') } : {})}
                                        />
                                        {/* Label — short name */}
                                        <a-text
                                            value={obj.name}
                                            position={labelPos}
                                            align="center"
                                            color={isTarget ? '#36D9FF' : '#7D88A3'}
                                            width="1.5"
                                        />
                                        {/* Action hint — only on target */}
                                        {isTarget && !isCompleted && (
                                            <a-text
                                                value={`[Click: ${obj.action}]`}
                                                position={actionPos}
                                                align="center"
                                                color="#D4AF37"
                                                width="1.3"
                                            />
                                        )}
                                        {/* Completed checkmark */}
                                        {isCompleted && (
                                            <a-text
                                                value="Done"
                                                position={actionPos}
                                                align="center"
                                                color="#2EE89A"
                                                width="1.5"
                                            />
                                        )}
                                    </a-entity>
                                );
                            })}

                            {/* Camera */}
                            <a-camera position="0 1.6 1" look-controls wasd-controls>
                                <a-cursor color="#36D9FF" fuse="false" raycaster="objects: .clickable" />
                            </a-camera>
                        </a-scene>
                    ) : (
                        <div className={styles.loading}>
                            <div className="animate-pulse" style={{ fontSize: '2rem' }}>🔄</div>
                            <p>Loading XR Environment...</p>
                        </div>
                    )}

                    {/* Desktop Interaction Hint */}
                    {!vrMode && aframeLoaded && !allDone && (
                        <div className={styles.desktopHint} style={{
                            position: 'absolute', bottom: '20px', left: '50%', transform: 'translateX(-50%)',
                            background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(5px)', padding: '10px 20px',
                            borderRadius: '20px', color: '#fff', fontSize: '14px', zIndex: 10,
                            border: '1px solid rgba(255,255,255,0.2)', pointerEvents: 'none', textAlign: 'center'
                        }}>
                            <div>🖱️ <b>Desktop Mode:</b> Drag to look around.</div>
                            <div style={{ color: 'var(--accent-primary)', marginTop: '4px' }}>Center the cyan circle cursor on an object to interact, then click.</div>
                        </div>
                    )}

                    {/* VR Toggle */}
                    <div className="vr-toggle">
                        <button
                            className={`btn ${vrMode ? 'btn-primary' : 'btn-secondary'} btn-sm`}
                            onClick={handleVRToggle}
                            id="btn-vr-toggle"
                        >
                            {vrMode ? '🥽 VR Mode' : '🖥️ Desktop Mode'}
                        </button>
                    </div>

                    {/* Hazard Alert Overlay */}
                    {hazardAlert && (
                        <div className="hazard-alert">
                            <h3>⚠ Safety Hazard!</h3>
                            <p>{hazardAlert}</p>
                            <button
                                className="btn btn-secondary btn-sm"
                                onClick={() => setHazardAlert(null)}
                                style={{ marginTop: 'var(--space-3)' }}
                            >
                                I Understand
                            </button>
                        </div>
                    )}

                    {/* Success overlay */}
                    {allDone && (
                        <div className={styles.completeOverlay}>
                            <div className={styles.completeContent}>
                                <div className={styles.completeIcon}>🎉</div>
                                <h2>Lab Complete!</h2>
                                <p>Great work! Proceeding to assessment...</p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Side Panel */}
                <div className={styles.sidePanel}>
                    {/* Current Instruction */}
                    {step && (
                        <div className={`${styles.instructionCard} animate-slide-left`} key={currentStep}>
                            <div className={styles.instructionHeader}>
                                <span className={styles.stepBadge}>Step {currentStep + 1}</span>
                                <span className={styles.stepName}>{step.title}</span>
                            </div>
                            <p className={styles.instructionText}>{step.instruction}</p>
                            {step.safetyNote && (
                                <div className={styles.safetyNote}>
                                    <span>⚠</span> {step.safetyNote}
                                </div>
                            )}
                        </div>
                    )}

                    {/* AI Hint */}
                    {aiHint && (
                        <div className={styles.hintCard}>
                            <h5>💡 AI Safety Coach</h5>
                            <p>{aiHint}</p>
                        </div>
                    )}

                    {/* Controls */}
                    <div className={styles.controls}>
                        <button
                            className="btn btn-outline btn-sm"
                            onClick={handleHint}
                            disabled={loadingHint || allDone}
                        >
                            {loadingHint ? '⏳ Thinking...' : '💡 Hint'}
                        </button>
                        <button
                            className="btn btn-secondary btn-sm"
                            onClick={togglePause}
                        >
                            {isPaused ? '▶ Resume' : '⏸ Pause'}
                        </button>
                        <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => navigate('/catalog')}
                        >
                            🚪 Exit
                        </button>
                    </div>

                    {/* Progress Steps */}
                    <div className={styles.stepsTracker}>
                        <h5>Progress</h5>
                        {mod.steps.map((s, i) => (
                            <div
                                key={i}
                                className={`${styles.trackerStep} ${completedSteps.includes(i) ? styles.done : i === currentStep ? styles.active : ''
                                    }`}
                            >
                                <span className={styles.trackerDot}>
                                    {completedSteps.includes(i) ? '✓' : i + 1}
                                </span>
                                <span className={styles.trackerLabel}>{s.title}</span>
                            </div>
                        ))}
                    </div>

                    {/* Live Stats */}
                    <div className={styles.liveStats}>
                        <div className={styles.liveStat}>
                            <span className={styles.liveStatIcon}>⚠</span>
                            <span>Hazard Mistakes</span>
                            <span className={styles.liveStatValue} style={{ color: hazardMistakes > 0 ? 'var(--danger)' : 'var(--success)' }}>
                                {hazardMistakes}
                            </span>
                        </div>
                        <div className={styles.liveStat}>
                            <span className={styles.liveStatIcon}>💡</span>
                            <span>Hints Used</span>
                            <span className={styles.liveStatValue}>{hintsUsed}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
