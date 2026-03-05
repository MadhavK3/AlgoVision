import { useTheme } from '../../App'

export default function SpeedSlider({ speed, onSpeedChange }) {
    const { darkMode } = useTheme()

    return (
        <div className="flex items-center gap-3">
            <label className={`text-xs font-medium whitespace-nowrap ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Speed
            </label>
            <input
                type="range"
                min="1"
                max="100"
                value={speed}
                onChange={(e) => onSpeedChange(Number(e.target.value))}
                className="w-24 sm:w-32 h-1.5 rounded-full appearance-none cursor-pointer"
                style={{
                    background: `linear-gradient(to right, #6366f1 0%, #6366f1 ${speed}%, ${darkMode ? '#1e1b4b' : '#e5e7eb'} ${speed}%, ${darkMode ? '#1e1b4b' : '#e5e7eb'} 100%)`,
                }}
            />
            <span className={`text-xs font-mono min-w-[2rem] ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                {speed}%
            </span>
        </div>
    )
}
