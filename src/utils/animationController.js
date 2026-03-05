export class AnimationController {
    constructor() {
        this.steps = [];
        this.currentStep = 0;
        this.isPlaying = false;
        this.isPaused = false;
        this.speed = 50;
        this.onStep = null;
        this.onComplete = null;
        this.timeoutId = null;
    }

    setSteps(steps) {
        this.steps = steps;
        this.currentStep = 0;
        this.isPlaying = false;
        this.isPaused = false;
    }

    setSpeed(speed) {
        this.speed = speed;
    }

    setCallbacks({ onStep, onComplete }) {
        if (onStep) this.onStep = onStep;
        if (onComplete) this.onComplete = onComplete;
    }

    play() {
        if (this.steps.length === 0) return;
        this.isPlaying = true;
        this.isPaused = false;
        this._runNextStep();
    }

    pause() {
        this.isPaused = true;
        this.isPlaying = false;
        if (this.timeoutId) {
            clearTimeout(this.timeoutId);
            this.timeoutId = null;
        }
    }

    resume() {
        if (this.isPaused) {
            this.isPaused = false;
            this.isPlaying = true;
            this._runNextStep();
        }
    }

    step() {
        if (this.currentStep < this.steps.length) {
            const stepData = this.steps[this.currentStep];
            this.currentStep++;
            if (this.onStep) this.onStep(stepData, this.currentStep, this.steps.length);
            if (this.currentStep >= this.steps.length && this.onComplete) {
                this.onComplete();
            }
        }
    }

    reset() {
        this.pause();
        this.steps = [];
        this.currentStep = 0;
        this.isPlaying = false;
        this.isPaused = false;
    }

    _runNextStep() {
        if (!this.isPlaying || this.isPaused) return;
        if (this.currentStep >= this.steps.length) {
            this.isPlaying = false;
            if (this.onComplete) this.onComplete();
            return;
        }

        const stepData = this.steps[this.currentStep];
        this.currentStep++;

        if (this.onStep) this.onStep(stepData, this.currentStep, this.steps.length);

        const delay = Math.max(10, 500 - this.speed * 4.5);
        this.timeoutId = setTimeout(() => this._runNextStep(), delay);
    }

    getProgress() {
        if (this.steps.length === 0) return 0;
        return (this.currentStep / this.steps.length) * 100;
    }

    isComplete() {
        return this.currentStep >= this.steps.length;
    }
}
