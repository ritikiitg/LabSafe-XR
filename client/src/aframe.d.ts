// A-Frame custom element type declarations for JSX/TSX
// Must augment the 'react' module's JSX namespace when using jsx: "react-jsx"

import 'react';

type AFrameElement = React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & Record<string, unknown>;

declare module 'react' {
    namespace JSX {
        interface IntrinsicElements {
            'a-scene': AFrameElement;
            'a-entity': AFrameElement;
            'a-box': AFrameElement;
            'a-sphere': AFrameElement;
            'a-cylinder': AFrameElement;
            'a-plane': AFrameElement;
            'a-sky': AFrameElement;
            'a-light': AFrameElement;
            'a-text': AFrameElement;
            'a-camera': AFrameElement;
            'a-cursor': AFrameElement;
            'a-ring': AFrameElement;
            'a-torus': AFrameElement;
            'a-cone': AFrameElement;
        }
    }
}
