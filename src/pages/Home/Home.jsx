import { motion } from 'framer-motion'
import AlgorithmCard from '../../components/AlgorithmCard/AlgorithmCard'
import { useTheme } from '../../App'

const categories = [
    {
        title: 'Sorting Algorithms',
        description: 'Visualize Bubble Sort, Selection Sort, Insertion Sort, Merge Sort, and Quick Sort with animated bar charts.',
        icon: '📊',
        to: '/sorting',
        color: 'from-indigo-500 to-purple-600',
    },
    {
        title: 'Graph Algorithms',
        description: 'Explore BFS and DFS traversals on interactive graphs. Add nodes, connect edges, and watch traversals unfold.',
        icon: '🕸️',
        to: '/graph',
        color: 'from-cyan-500 to-blue-600',
    },
    {
        title: 'Pathfinding Algorithms',
        description: "Find shortest paths with Dijkstra's and A* algorithms on interactive grids. Place walls and watch the search.",
        icon: '🗺️',
        to: '/pathfinding',
        color: 'from-emerald-500 to-teal-600',
    },
    {
        title: 'Searching Algorithms',
        description: 'Coming soon — Linear Search, Binary Search, and more with step-by-step visual explanations.',
        icon: '🔍',
        to: '/sorting',
        color: 'from-amber-500 to-orange-600',
    },
]

const features = [
    { icon: '⚡', title: 'Real-Time', desc: 'Watch algorithms execute step by step' },
    { icon: '🎮', title: 'Interactive', desc: 'Control speed, pause, and step through' },
    { icon: '📖', title: 'Educational', desc: 'See pseudocode and complexity analysis' },
    { icon: '🌙', title: 'Dark Mode', desc: 'Beautiful UI with theme switching' },
]

export default function Home() {
    const { darkMode } = useTheme()

    return (
        <div className="pt-16">
            {/* Hero */}
            <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
                {/* Animated background orbs */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-1/4 -left-20 w-72 h-72 rounded-full bg-primary/10 blur-3xl animate-pulse" />
                    <div className="absolute bottom-1/4 -right-20 w-96 h-96 rounded-full bg-accent/10 blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
                </div>

                <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-8 text-sm">
                            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                            <span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>Interactive Algorithm Playground</span>
                        </div>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                        className="text-4xl sm:text-5xl md:text-7xl font-black leading-tight mb-6"
                    >
                        <span className={darkMode ? 'text-white' : 'text-gray-900'}>Learn Algorithms</span>
                        <br />
                        <span className="gradient-text">Through Visualization</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className={`text-lg sm:text-xl max-w-2xl mx-auto mb-10 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}
                    >
                        Understand complex algorithms with real-time simulation and interactive controls.
                        Watch sorting, graph traversal, and pathfinding come to life.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                    >
                        <a href="/sorting" className="btn-primary text-center">
                            Start Exploring →
                        </a>
                        <a
                            href="#categories"
                            className={`px-6 py-3 rounded-xl font-semibold text-center border transition-all ${darkMode
                                ? 'border-primary/30 text-primary-light hover:bg-primary/10'
                                : 'border-primary/20 text-primary hover:bg-primary/5'
                                }`}
                        >
                            View Algorithms
                        </a>
                    </motion.div>
                </div>
            </section>

            {/* Features */}
            <section className="py-20 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {features.map((feature, i) => (
                            <motion.div
                                key={feature.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className={`glass-card p-5 text-center ${!darkMode ? 'bg-white/60' : ''}`}
                            >
                                <div className="text-3xl mb-3">{feature.icon}</div>
                                <h3 className={`font-bold mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{feature.title}</h3>
                                <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{feature.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Algorithm Categories */}
            <section id="categories" className="py-20 px-4">
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-14"
                    >
                        <h2 className={`text-3xl sm:text-4xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                            Algorithm <span className="gradient-text">Categories</span>
                        </h2>
                        <p className={`text-lg max-w-xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                            Choose a category and start your visual learning journey
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {categories.map((cat, i) => (
                            <AlgorithmCard key={cat.title} {...cat} delay={i * 0.1} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className={`py-8 px-4 text-center border-t ${darkMode ? 'border-primary/10' : 'border-gray-200'}`}>
                <p className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Made with ❤️ by{' '}
                    <span className="gradient-text font-bold">Hustlers</span>
                    {' '}— Madhav, Om, Sidhant, Atharva
                </p>
            </footer>
        </div>
    )
}
