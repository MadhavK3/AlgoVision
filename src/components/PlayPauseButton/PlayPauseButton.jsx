import { motion } from 'framer-motion'

export default function PlayPauseButton({ isPlaying, onPlay, onPause }) {
    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={isPlaying ? onPause : onPlay}
            className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm text-white transition-all duration-300"
            style={{
                background: isPlaying
                    ? 'linear-gradient(135deg, #ef4444, #f97316)'
                    : 'linear-gradient(135deg, #6366f1, #06b6d4)',
                boxShadow: isPlaying
                    ? '0 4px 15px rgba(239, 68, 68, 0.3)'
                    : '0 4px 15px rgba(99, 102, 241, 0.3)',
            }}
        >
            {isPlaying ? (
                <>
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    Pause
                </>
            ) : (
                <>
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                    </svg>
                    Play
                </>
            )}
        </motion.button>
    )
}
