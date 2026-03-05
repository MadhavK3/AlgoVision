import PlayPauseButton from '../PlayPauseButton/PlayPauseButton'
import ResetButton from '../ResetButton/ResetButton'
import SpeedSlider from '../SpeedSlider/SpeedSlider'
import { motion } from 'framer-motion'
import { useTheme } from '../../App'

export default function ControlPanel({
    isPlaying,
    onPlay,
    onPause,
    onReset,
    onStep,
    speed,
    onSpeedChange,
    algorithm,
    onAlgorithmChange,
    algorithms = [],
    extraControls,
    progress = 0,
}) {
    const { darkMode } = useTheme()

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`glass rounded-2xl p-4 ${darkMode ? '' : 'bg-white/70'}`}
        >
            {/* Algorithm Selector */}
            {algorithms.length > 0 && (
                <div className="mb-4">
                    <label className={`text-xs font-medium mb-1.5 block ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        Algorithm
                    </label>
                    <select
                        value={algorithm}
                        onChange={(e) => onAlgorithmChange(e.target.value)}
                        className={`w-full px-3 py-2 rounded-lg text-sm font-medium transition-all outline-none ${darkMode
                                ? 'bg-surface-light/60 text-white border border-primary/20 focus:border-primary/50'
                                : 'bg-gray-100 text-gray-900 border border-gray-200 focus:border-primary'
                            }`}
                    >
                        {algorithms.map((algo) => (
                            <option key={algo.value} value={algo.value}>
                                {algo.label}
                            </option>
                        ))}
                    </select>
                </div>
            )}

            {/* Controls Row */}
            <div className="flex flex-wrap items-center gap-2 mb-4">
                <PlayPauseButton isPlaying={isPlaying} onPlay={onPlay} onPause={onPause} />
                <ResetButton onReset={onReset} />

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onStep}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all duration-300 border ${darkMode
                            ? 'border-primary/30 text-primary-light hover:bg-primary/10 bg-primary/5'
                            : 'border-primary/20 text-primary hover:bg-primary/10 bg-primary/5'
                        }`}
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                    </svg>
                    Step
                </motion.button>
            </div>

            {/* Speed Slider */}
            <div className="mb-3">
                <SpeedSlider speed={speed} onSpeedChange={onSpeedChange} />
            </div>

            {/* Extra Controls */}
            {extraControls && <div className="pt-3 border-t border-primary/10">{extraControls}</div>}

            {/* Progress Bar */}
            {progress > 0 && (
                <div className="mt-3">
                    <div className={`w-full h-1.5 rounded-full overflow-hidden ${darkMode ? 'bg-surface-light' : 'bg-gray-200'}`}>
                        <motion.div
                            className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.3 }}
                        />
                    </div>
                    <p className={`text-xs mt-1 ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                        {Math.round(progress)}% complete
                    </p>
                </div>
            )}
        </motion.div>
    )
}
