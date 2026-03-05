// Sound effects engine using Web Audio API — no external files needed
let audioCtx = null;

function getAudioContext() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    return audioCtx;
}

let soundEnabled = true;

export function setSoundEnabled(enabled) {
    soundEnabled = enabled;
}

export function isSoundEnabled() {
    return soundEnabled;
}

function playTone(frequency, duration = 0.08, type = 'sine', volume = 0.15) {
    if (!soundEnabled) return;
    try {
        const ctx = getAudioContext();
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();

        oscillator.type = type;
        oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);

        gainNode.gain.setValueAtTime(volume, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);

        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + duration);
    } catch (e) {
        // Silently fail if audio context isn't available
    }
}

// Sorting sounds — pitch mapped to value
export function playCompareSound(value, maxValue = 100) {
    const freq = 200 + (value / maxValue) * 600;
    playTone(freq, 0.06, 'sine', 0.1);
}

export function playSwapSound(value, maxValue = 100) {
    const freq = 200 + (value / maxValue) * 600;
    playTone(freq, 0.1, 'triangle', 0.12);
}

export function playSortedSound(index, total = 30) {
    const freq = 300 + (index / total) * 900;
    playTone(freq, 0.12, 'sine', 0.08);
}

// Graph / Pathfinding sounds
export function playVisitSound() {
    playTone(440, 0.06, 'sine', 0.08);
}

export function playDiscoverSound() {
    playTone(523, 0.05, 'triangle', 0.06);
}

export function playPathSound(step, total) {
    const freq = 400 + (step / Math.max(total, 1)) * 400;
    playTone(freq, 0.15, 'sine', 0.1);
}

export function playCompleteSound() {
    // Play a cheerful ascending arpeggio
    const notes = [523, 659, 784, 1047];
    notes.forEach((freq, i) => {
        setTimeout(() => playTone(freq, 0.2, 'sine', 0.12), i * 120);
    });
}

// UI sounds
export function playClickSound() {
    playTone(800, 0.04, 'square', 0.05);
}

export function playResetSound() {
    playTone(300, 0.15, 'sawtooth', 0.06);
}

// Intro whoosh
export function playIntroSound() {
    try {
        const ctx = getAudioContext();
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();

        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(100, ctx.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.5);
        oscillator.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 1.2);

        gainNode.gain.setValueAtTime(0.001, ctx.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 0.3);
        gainNode.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 0.8);
        gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.5);

        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);

        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + 1.5);

        // secondary shimmer
        setTimeout(() => playTone(1200, 0.3, 'sine', 0.06), 400);
        setTimeout(() => playTone(1500, 0.25, 'sine', 0.04), 600);
    } catch (e) {
        // ignore
    }
}
