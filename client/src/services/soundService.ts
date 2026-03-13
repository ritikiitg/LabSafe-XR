// Sound utility — plays audio files from public/ folder
// Respects the audio setting from the user store

import { useUserStore } from '../stores/userStore';

const audioCache: Record<string, HTMLAudioElement> = {};

function getAudio(src: string): HTMLAudioElement {
    if (!audioCache[src]) {
        audioCache[src] = new Audio(src);
    }
    return audioCache[src];
}

/** Play the click sound (for interactive elements like links, checkboxes, toggles) */
export function playClick() {
    const { settings } = useUserStore.getState();
    if (!settings.audio) return;
    const audio = getAudio('/click.wav');
    audio.currentTime = 0;
    audio.volume = 0.3;
    audio.play().catch(() => { });
}

/** Play the send/button sound (for primary buttons and form submissions) */
export function playButton() {
    const { settings } = useUserStore.getState();
    if (!settings.audio) return;
    const audio = getAudio('/send.wav');
    audio.currentTime = 0;
    audio.volume = 0.4;
    audio.play().catch(() => { });
}
