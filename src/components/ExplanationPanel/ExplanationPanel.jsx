import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from '../../App'

const tabs = [
    { id: 'info', label: 'Info' },
    { id: 'pseudocode', label: 'Pseudocode' },
    { id: 'code', label: 'Code' },
]

export default function ExplanationPanel({ algorithmInfo, currentStep }) {
    const [activeTab, setActiveTab] = useState('info')
    const { darkMode } = useTheme()

    if (!algorithmInfo) return null

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className={`glass rounded-2xl p-4 h-full flex flex-col ${darkMode ? '' : 'bg-white/70'}`}
        >
            <h3 className={`text-lg font-bold mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {algorithmInfo.name}
            </h3>

            {/* Tabs */}
            <div className={`flex gap-1 mb-4 p-1 rounded-lg ${darkMode ? 'bg-surface-light/50' : 'bg-gray-100'}`}>
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`relative px-3 py-1.5 rounded-md text-xs font-medium transition-all ${activeTab === tab.id
                                ? darkMode ? 'text-white' : 'text-gray-900'
                                : darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        {activeTab === tab.id && (
                            <motion.div
                                layoutId="activeTab"
                                className={`absolute inset-0 rounded-md ${darkMode ? 'bg-primary/30' : 'bg-white shadow-sm'}`}
                                transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                            />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                    </button>
                ))}
            </div>

            {/* Tab Content */}
            <div className="flex-1 overflow-auto">
                <AnimatePresence mode="wait">
                    {activeTab === 'info' && (
                        <motion.div
                            key="info"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="space-y-4"
                        >
                            <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                {algorithmInfo.description}
                            </p>

                            {/* Complexity */}
                            <div className="space-y-2">
                                <h4 className={`text-xs font-semibold uppercase tracking-wider ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                    Complexity
                                </h4>
                                <div className="grid grid-cols-2 gap-2">
                                    {Object.entries(algorithmInfo.timeComplexity).map(([key, value]) => (
                                        <div
                                            key={key}
                                            className={`px-3 py-2 rounded-lg ${darkMode ? 'bg-surface-light/40' : 'bg-gray-50'}`}
                                        >
                                            <p className={`text-[10px] uppercase tracking-wider ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                                                {key}
                                            </p>
                                            <p className={`text-sm font-mono font-semibold ${darkMode ? 'text-primary-light' : 'text-primary'}`}>
                                                {value}
                                            </p>
                                        </div>
                                    ))}
                                    <div className={`px-3 py-2 rounded-lg ${darkMode ? 'bg-surface-light/40' : 'bg-gray-50'}`}>
                                        <p className={`text-[10px] uppercase tracking-wider ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                                            Space
                                        </p>
                                        <p className={`text-sm font-mono font-semibold ${darkMode ? 'text-accent-light' : 'text-accent'}`}>
                                            {algorithmInfo.spaceComplexity}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Current Step */}
                            {currentStep && (
                                <div className={`p-3 rounded-lg border ${darkMode ? 'border-primary/20 bg-primary/5' : 'border-primary/10 bg-primary/5'}`}>
                                    <p className={`text-[10px] uppercase tracking-wider mb-1 ${darkMode ? 'text-primary-light' : 'text-primary'}`}>
                                        Current Step
                                    </p>
                                    <p className={`text-sm ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                                        {currentStep.description}
                                    </p>
                                </div>
                            )}
                        </motion.div>
                    )}

                    {activeTab === 'pseudocode' && (
                        <motion.div
                            key="pseudocode"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            <pre className={`text-xs leading-relaxed font-mono p-4 rounded-lg overflow-auto ${darkMode ? 'bg-surface-light/40 text-gray-300' : 'bg-gray-50 text-gray-700'
                                }`}>
                                {algorithmInfo.pseudocode}
                            </pre>
                        </motion.div>
                    )}

                    {activeTab === 'code' && (
                        <motion.div
                            key="code"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            <pre className={`text-xs leading-relaxed font-mono p-4 rounded-lg overflow-auto ${darkMode ? 'bg-surface-light/40 text-green-300' : 'bg-gray-50 text-green-700'
                                }`}>
                                {algorithmInfo.code}
                            </pre>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    )
}
