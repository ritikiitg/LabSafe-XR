export interface LabStep {
    id: number;
    title: string;
    instruction: string;
    safetyNote?: string;
    objectId: string;
    correctAction: string;
    hazardIfWrong?: string;
}

export interface LabModule {
    id: string;
    title: string;
    subtitle: string;
    description: string;
    difficulty: 'beginner' | 'intermediate' | 'advanced';
    duration: string;
    xrType: 'VR' | 'AR' | 'Desktop 3D';
    icon: string;
    objectives: string[];
    prerequisites: string[];
    safetyWarnings: string[];
    steps: LabStep[];
    concepts: string[];
}

export const labModules: LabModule[] = [
    {
        id: 'acid-titration',
        title: 'Acid Titration Safety',
        subtitle: 'Chemistry Lab Module',
        description:
            'Learn proper acid titration technique with a focus on chemical safety, personal protective equipment, and emergency procedures. This module simulates a real chemistry lab environment where you will handle corrosive substances.',
        difficulty: 'intermediate',
        duration: '15 min',
        xrType: 'VR',
        icon: '🧪',
        objectives: [
            'Identify and use correct PPE for acid handling',
            'Set up titration apparatus in the correct order',
            'Recognize chemical hazards and emergency responses',
            'Perform a safe titration procedure',
            'Properly dispose of chemical waste',
        ],
        prerequisites: [
            'Basic understanding of acids and bases',
            'Familiarity with lab glassware names',
        ],
        safetyWarnings: [
            'Always wear safety goggles and gloves when handling acids',
            'Never pipette by mouth — always use a pipette filler',
            'Know the location of the emergency eyewash station',
            'Report all spills immediately to the instructor',
        ],
        concepts: ['PPE Compliance', 'Equipment Handling', 'Hazard Awareness', 'Procedure Accuracy', 'Waste Disposal'],
        steps: [
            {
                id: 1,
                title: 'Put on Safety Equipment',
                instruction: 'Click on the safety goggles and lab gloves to put them on before handling any chemicals.',
                safetyNote: 'PPE must ALWAYS be worn before touching any chemicals.',
                objectId: 'safety-goggles',
                correctAction: 'equip-ppe',
                hazardIfWrong: 'DANGER: Handling acids without eye protection can cause permanent eye damage!',
            },
            {
                id: 2,
                title: 'Check Chemical Labels',
                instruction: 'Click on the acid bottle to read its safety label and concentration.',
                safetyNote: 'Always verify chemical identity and concentration before use.',
                objectId: 'acid-bottle',
                correctAction: 'read-label',
                hazardIfWrong: 'WARNING: Using the wrong chemical or concentration can cause violent reactions!',
            },
            {
                id: 3,
                title: 'Set Up Burette',
                instruction: 'Place the burette in the clamp stand and fill it with the NaOH solution.',
                objectId: 'burette',
                correctAction: 'setup-burette',
                hazardIfWrong: 'Incorrect setup can lead to spills and inaccurate measurements.',
            },
            {
                id: 4,
                title: 'Measure Acid with Pipette',
                instruction: 'Use the pipette filler (NOT your mouth) to measure 25ml of acid into the conical flask.',
                safetyNote: 'NEVER pipette by mouth! Use a pipette filler.',
                objectId: 'pipette',
                correctAction: 'use-pipette-filler',
                hazardIfWrong: 'CRITICAL HAZARD: Mouth pipetting acid can cause severe chemical burns to your mouth and throat!',
            },
            {
                id: 5,
                title: 'Add Indicator',
                instruction: 'Add 2-3 drops of phenolphthalein indicator to the acid in the conical flask.',
                objectId: 'indicator',
                correctAction: 'add-indicator',
            },
            {
                id: 6,
                title: 'Perform Titration',
                instruction: 'Slowly open the burette stopcock and add NaOH drop by drop while swirling the flask. Stop when the solution turns pink.',
                safetyNote: 'Add slowly — overshooting wastes reagents and time.',
                objectId: 'stopcock',
                correctAction: 'titrate-slowly',
                hazardIfWrong: 'Adding too fast causes overshooting. You must restart the experiment.',
            },
            {
                id: 7,
                title: 'Record Results',
                instruction: 'Read the burette volume at the meniscus level and record the endpoint.',
                objectId: 'burette-reading',
                correctAction: 'record-volume',
            },
            {
                id: 8,
                title: 'Dispose of Waste',
                instruction: 'Pour the neutralized solution into the designated waste container. Rinse all glassware.',
                safetyNote: 'NEVER pour chemicals down the regular drain.',
                objectId: 'waste-container',
                correctAction: 'proper-disposal',
                hazardIfWrong: 'Improper disposal of chemical waste violates safety regulations and can harm the environment!',
            },
        ],
    },
    {
        id: 'electrical-safety',
        title: 'Electrical Circuit Safety',
        subtitle: 'Engineering Lab Module',
        description:
            'Master safe practices for building and testing electrical circuits. Learn to identify hazards, use proper measuring equipment, and follow lockout/tagout procedures.',
        difficulty: 'advanced',
        duration: '20 min',
        xrType: 'VR',
        icon: '⚡',
        objectives: [
            'Identify electrical hazards before starting work',
            'Use multimeters and oscilloscopes safely',
            'Follow proper circuit assembly procedures',
            'Apply lockout/tagout principles',
            'Respond to electrical emergencies',
        ],
        prerequisites: [
            'Basic understanding of voltage, current, and resistance',
            'Familiarity with circuit components',
        ],
        safetyWarnings: [
            'Never work on live circuits without proper training',
            'Always verify circuits are de-energized before touching',
            'Keep liquids away from electrical equipment',
            'Know the location of the emergency power cutoff',
        ],
        concepts: ['PPE Compliance', 'Equipment Handling', 'Hazard Awareness', 'Procedure Accuracy', 'Emergency Response'],
        steps: [
            {
                id: 1,
                title: 'Inspect Workspace',
                instruction: 'Check the workbench for hazards: look for exposed wires, liquid spills, and ensure the area is clear.',
                objectId: 'workbench',
                correctAction: 'inspect-area',
                hazardIfWrong: 'Working in an unsafe area increases risk of electrical shock!',
            },
            {
                id: 2,
                title: 'Wear Safety Equipment',
                instruction: 'Put on insulated gloves and safety glasses before handling electrical components.',
                objectId: 'insulated-gloves',
                correctAction: 'equip-ppe',
                hazardIfWrong: 'DANGER: Handling electrical components without insulation risks electric shock!',
            },
            {
                id: 3,
                title: 'Verify Power is Off',
                instruction: 'Use the multimeter to confirm the power supply is turned off and reads 0V.',
                safetyNote: 'ALWAYS verify zero energy before touching any circuit.',
                objectId: 'multimeter',
                correctAction: 'verify-zero-energy',
                hazardIfWrong: 'CRITICAL: Touching a live circuit can cause severe burns or cardiac arrest!',
            },
            {
                id: 4,
                title: 'Assemble Circuit',
                instruction: 'Connect the resistor, LED, and wires to the breadboard according to the schematic.',
                objectId: 'breadboard',
                correctAction: 'assemble-circuit',
                hazardIfWrong: 'Incorrect wiring can cause short circuits and component damage.',
            },
            {
                id: 5,
                title: 'Double-Check Connections',
                instruction: 'Review all connections against the schematic before powering on.',
                objectId: 'schematic',
                correctAction: 'verify-connections',
            },
            {
                id: 6,
                title: 'Power On Safely',
                instruction: 'Stand clear, then turn on the power supply at the lowest voltage setting.',
                safetyNote: 'Always start at the lowest voltage and increase gradually.',
                objectId: 'power-supply',
                correctAction: 'power-on-low',
                hazardIfWrong: 'Starting at high voltage can blow components and create sparks!',
            },
            {
                id: 7,
                title: 'Take Measurements',
                instruction: 'Use the multimeter to measure voltage across the LED and current through the circuit.',
                objectId: 'multimeter-probe',
                correctAction: 'measure-safely',
            },
            {
                id: 8,
                title: 'Power Down and Clean Up',
                instruction: 'Turn off the power supply, disconnect all components, and organize the workspace.',
                objectId: 'power-switch',
                correctAction: 'safe-shutdown',
                hazardIfWrong: 'Leaving circuits powered on is a fire hazard!',
            },
        ],
    },
];
