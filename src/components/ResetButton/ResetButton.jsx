import { motion } from 'framer-motion'
import { useTheme } from '../../App'

export default function ResetButton({ onReset }) {
    const { darkMode } = useTheme()

    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onReset}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all duration-300 border ${darkMode
                    ? 'border-gray-600 text-gray-300 hover:border-gray-400 hover:text-white bg-surface/50'
                    : 'border-gray-300 text-gray-600 hover:border-gray-500 hover:text-gray-900 bg-white/50'
                }`}
        >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Reset
        </motion.button>
    )
}
