import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useTheme } from '../../App'

export default function AlgorithmCard({ title, description, icon, to, color = 'from-primary to-accent', delay = 0 }) {
    const { darkMode } = useTheme()

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay }}
        >
            <Link to={to}>
                <div className={`glass-card p-6 h-full cursor-pointer group ${!darkMode ? 'bg-white/60' : ''}`}>
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                        <span className="text-2xl">{icon}</span>
                    </div>
                    <h3 className={`text-lg font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {title}
                    </h3>
                    <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        {description}
                    </p>
                    <div className="mt-4 flex items-center gap-2 text-primary-light text-sm font-medium group-hover:gap-3 transition-all duration-300">
                        <span>Explore</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </div>
                </div>
            </Link>
        </motion.div>
    )
}
