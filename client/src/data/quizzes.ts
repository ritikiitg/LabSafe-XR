export interface QuizQuestion {
    id: number;
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
    concept: string;
}

export interface ModuleQuiz {
    moduleId: string;
    questions: QuizQuestion[];
}

export const moduleQuizzes: ModuleQuiz[] = [
    {
        moduleId: 'acid-titration',
        questions: [
            {
                id: 1,
                question: 'What is the FIRST thing you should do before handling any chemicals in the lab?',
                options: [
                    'Read the chemical label',
                    'Put on safety goggles and gloves',
                    'Set up the burette',
                    'Open the fume hood',
                ],
                correctIndex: 1,
                explanation: 'PPE (Personal Protective Equipment) must always be worn BEFORE any contact with chemicals. This includes safety goggles for eye protection and appropriate gloves.',
                concept: 'PPE Compliance',
            },
            {
                id: 2,
                question: 'How should you measure acid into a flask during titration?',
                options: [
                    'Pour directly from the bottle',
                    'Use a pipette with mouth suction',
                    'Use a pipette with a pipette filler',
                    'Estimate the volume by eye',
                ],
                correctIndex: 2,
                explanation: 'NEVER pipette by mouth! Always use a pipette filler (bulb or mechanical) to measure liquids safely. Mouth pipetting risks ingesting hazardous chemicals.',
                concept: 'Equipment Handling',
            },
            {
                id: 3,
                question: 'You notice a small acid spill on the bench. What should you do?',
                options: [
                    'Ignore it — small spills are harmless',
                    'Wipe it with your bare hand and paper towel',
                    'Report it immediately and neutralize with appropriate agent',
                    'Leave it for the next class to handle',
                ],
                correctIndex: 2,
                explanation: 'All chemical spills, no matter how small, must be reported immediately. Use appropriate neutralizing agents and proper cleanup procedures.',
                concept: 'Hazard Awareness',
            },
            {
                id: 4,
                question: 'During titration, what happens if you add NaOH too quickly?',
                options: [
                    'The reaction speeds up and finishes faster',
                    'You overshoot the endpoint and must restart',
                    'Nothing — speed does not matter',
                    'The indicator changes color permanently',
                ],
                correctIndex: 1,
                explanation: 'Adding titrant too quickly makes it easy to miss the endpoint, where the solution changes color. Overshooting means you must prepare a new sample and restart.',
                concept: 'Procedure Accuracy',
            },
            {
                id: 5,
                question: 'How should you dispose of the neutralized solution after the experiment?',
                options: [
                    'Pour it down the regular sink drain',
                    'Put it in the designated chemical waste container',
                    'Leave it in the flask for reuse',
                    'Pour it in the trash can',
                ],
                correctIndex: 1,
                explanation: 'Chemical waste must ALWAYS go into designated waste containers. Pouring chemicals down regular drains violates environmental safety regulations.',
                concept: 'Waste Disposal',
            },
            {
                id: 6,
                question: 'What should you check on a chemical bottle BEFORE using it?',
                options: [
                    'The color of the liquid',
                    'The label — name, concentration, and hazard symbols',
                    'Whether it feels warm or cold',
                    'Nothing — the teacher already verified it',
                ],
                correctIndex: 1,
                explanation: 'Always verify the chemical identity, concentration, and hazard warnings on the label. Using the wrong chemical or concentration can cause dangerous reactions.',
                concept: 'Hazard Awareness',
            },
            {
                id: 7,
                question: 'Where should you read the volume on a burette?',
                options: [
                    'At the top of the meniscus',
                    'At the bottom of the meniscus at eye level',
                    'At any point — it does not matter',
                    'From above, looking down',
                ],
                correctIndex: 1,
                explanation: 'Read the burette at the bottom of the meniscus at eye level to get an accurate measurement. Reading from an angle causes parallax error.',
                concept: 'Procedure Accuracy',
            },
        ],
    },
    {
        moduleId: 'electrical-safety',
        questions: [
            {
                id: 1,
                question: 'Before touching any electrical circuit, what must you verify first?',
                options: [
                    'That the circuit looks correctly assembled',
                    'That the power supply is off and reads 0V',
                    'That you have a screwdriver ready',
                    'That the room lights are on',
                ],
                correctIndex: 1,
                explanation: 'Always verify zero energy state using a multimeter before touching any circuit. Visual inspection is not sufficient — circuits can hold residual charge.',
                concept: 'Hazard Awareness',
            },
            {
                id: 2,
                question: 'What PPE should you wear when working with electrical circuits?',
                options: [
                    'Latex gloves and a face mask',
                    'Insulated gloves and safety glasses',
                    'No PPE is needed for low voltage',
                    'Just safety glasses',
                ],
                correctIndex: 1,
                explanation: 'Insulated gloves protect against electric shock, and safety glasses protect against sparks or component failures that can send debris toward your eyes.',
                concept: 'PPE Compliance',
            },
            {
                id: 3,
                question: 'When powering on a circuit for the first time, you should:',
                options: [
                    'Set the power supply to maximum to test durability',
                    'Start at the lowest voltage and increase gradually',
                    'Turn it on and off quickly to test',
                    'Connect power first, then assemble the circuit',
                ],
                correctIndex: 1,
                explanation: 'Always start at the lowest voltage setting and increase gradually. This prevents sudden high current that could blow components or create sparks.',
                concept: 'Procedure Accuracy',
            },
            {
                id: 4,
                question: 'You smell burning from your circuit. What should you do?',
                options: [
                    'Keep working — it will stop',
                    'Immediately cut power and investigate the source',
                    'Add more ventilation and continue',
                    'Touch the components to find the hot one',
                ],
                correctIndex: 1,
                explanation: 'A burning smell indicates component overheating or failure. Immediately cut power, then investigate. Never touch components as they may be extremely hot.',
                concept: 'Emergency Response',
            },
            {
                id: 5,
                question: 'Why should you check all connections against the schematic before powering on?',
                options: [
                    'To make the circuit look neat',
                    'To prevent short circuits and component damage',
                    'To impress the instructor',
                    'It is optional if you are experienced',
                ],
                correctIndex: 1,
                explanation: 'Verification prevents short circuits, which can damage components, cause fires, or create shock hazards. This step is mandatory regardless of experience level.',
                concept: 'Procedure Accuracy',
            },
            {
                id: 6,
                question: 'After finishing work, what must you do before leaving the lab?',
                options: [
                    'Leave everything as-is for the next person',
                    'Just turn off the power supply',
                    'Turn off power, disconnect components, and organize workspace',
                    'Take a photo of the circuit and leave',
                ],
                correctIndex: 2,
                explanation: 'Safe shutdown includes: turning off power, disconnecting all components, and clearing the workspace. Leaving circuits assembled or powered is a fire risk.',
                concept: 'Procedure Accuracy',
            },
            {
                id: 7,
                question: 'What is the purpose of lockout/tagout in electrical work?',
                options: [
                    'To lock the lab door',
                    'To ensure equipment cannot be powered on during maintenance',
                    'To tag components with their values',
                    'To lock tools in the storage cabinet',
                ],
                correctIndex: 1,
                explanation: 'Lockout/tagout (LOTO) is a safety procedure ensuring equipment is properly shut off and cannot be started up again during maintenance or repair work.',
                concept: 'Hazard Awareness',
            },
        ],
    },
];
