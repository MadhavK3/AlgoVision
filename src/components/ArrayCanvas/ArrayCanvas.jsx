import { motion } from 'framer-motion'
import { useTheme } from '../../App'

export default function ArrayCanvas({ array, comparing = [], swapping = [], sorted = [] }) {
    const { darkMode } = useTheme()
    const maxVal = Math.max(...array, 1)

    const getBarColor = (index) => {
        if (sorted.includes(index)) return '#10b981'
        if (swapping.includes(index)) return '#ef4444'
        if (comparing.includes(index)) return '#f59e0b'
        return darkMode ? '#6366f1' : '#818cf8'
    }

    const getBarGlow = (index) => {
        if (sorted.includes(index)) return '0 0 12px rgba(16, 185, 129, 0.5)'
        if (swapping.includes(index)) return '0 0 12px rgba(239, 68, 68, 0.5)'
        if (comparing.includes(index)) return '0 0 12px rgba(245, 158, 11, 0.5)'
        return 'none'
    }

    return (
        <div className={`glass rounded-2xl p-6 ${darkMode ? '' : 'bg-white/70'}`}>
            <div className="flex items-end justify-center gap-[2px] sm:gap-1" style={{ height: '350px' }}>
                {array.map((value, index) => {
                    const height = (value / maxVal) * 100

                    return (
                        <motion.div
                            key={index}
                            className="relative rounded-t-sm sm:rounded-t-md"
                            style={{
                                width: `${Math.max(100 / array.length - 1, 2)}%`,
                                maxWidth: '40px',
                                backgroundColor: getBarColor(index),
                                boxShadow: getBarGlow(index),
                            }}
                            initial={{ height: 0 }}
                            animate={{ height: `${height}%` }}
                            transition={{ duration: 0.15, ease: 'easeOut' }}
                        >
                            {array.length <= 30 && (
                                <span className={`absolute -top-5 left-1/2 -translate-x-1/2 text-[10px] font-mono ${darkMode ? 'text-gray-400' : 'text-gray-500'
                                    }`}>
                                    {value}
                                </span>
                            )}
                        </motion.div>
                    )
                })}
            </div>

            {/* Legend */}
            <div className="flex flex-wrap justify-center gap-4 mt-4 pt-4 border-t border-primary/10">
                <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: '#f59e0b' }} />
                    <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Comparing</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: '#ef4444' }} />
                    <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Swapping</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: '#10b981' }} />
                    <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Sorted</span>
                </div>
            </div>
        </div>
    )
}
