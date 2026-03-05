import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { playIntroSound } from '../../utils/soundEffects'

export default function IntroScreen({ onComplete }) {
    const [phase, setPhase] = useState(0) // 0: dark, 1: logo, 2: text, 3: fade out

    useEffect(() => {
        // Phase transitions
        const t1 = setTimeout(() => setPhase(1), 300)
        const t2 = setTimeout(() => {
            setPhase(2)
            playIntroSound()
        }, 800)
        const t3 = setTimeout(() => setPhase(3), 3200)
        const t4 = setTimeout(() => onComplete(), 4000)

        return () => {
            clearTimeout(t1)
            clearTimeout(t2)
            clearTimeout(t3)
            clearTimeout(t4)
        }
    }, [onComplete])

    return (
        <AnimatePresence>
            {phase < 3 && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8 }}
                    className="fixed inset-0 z-[100] flex items-center justify-center"
                    style={{
                        background: 'radial-gradient(ellipse at center, #0f0a2a 0%, #000000 70%)',
                    }}
                    onClick={() => {
                        setPhase(3)
                        setTimeout(() => onComplete(), 400)
                    }}
                >
                    {/* Particle-like background dots */}
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        {Array.from({ length: 30 }).map((_, i) => (
                            <motion.div
                                key={i}
                                className="absolute w-1 h-1 rounded-full bg-primary/30"
                                initial={{
                                    x: Math.random() * window.innerWidth,
                                    y: Math.random() * window.innerHeight,
                                    opacity: 0,
                                }}
                                animate={{
                                    opacity: phase >= 1 ? [0, 0.6, 0] : 0,
                                    scale: phase >= 1 ? [0, 1.5, 0] : 0,
                                }}
                                transition={{
                                    duration: 2.5,
                                    delay: Math.random() * 1.5,
                                    ease: 'easeInOut',
                                }}
                            />
                        ))}
                    </div>

                    {/* Glow orbs */}
                    <motion.div
                        className="absolute w-64 h-64 rounded-full"
                        style={{
                            background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)',
                        }}
                        animate={{
                            scale: phase >= 1 ? [0, 2, 1.5] : 0,
                            opacity: phase >= 1 ? [0, 0.8, 0.4] : 0,
                        }}
                        transition={{ duration: 2, ease: 'easeOut' }}
                    />
                    <motion.div
                        className="absolute w-40 h-40 rounded-full"
                        style={{
                            background: 'radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%)',
                        }}
                        animate={{
                            scale: phase >= 1 ? [0, 2.5, 2] : 0,
                            opacity: phase >= 1 ? [0, 0.6, 0.3] : 0,
                        }}
                        transition={{ duration: 2.2, delay: 0.3, ease: 'easeOut' }}
                    />

                    <div className="relative z-10 text-center">
                        {/* Logo Icon */}
                        <motion.div
                            initial={{ scale: 0, rotateY: -180 }}
                            animate={
                                phase >= 1
                                    ? { scale: 1, rotateY: 0 }
                                    : {}
                            }
                            transition={{ type: 'spring', stiffness: 200, damping: 15, duration: 0.8 }}
                            className="mx-auto mb-6"
                        >
                            <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-primary via-purple-500 to-accent flex items-center justify-center shadow-2xl"
                                style={{ boxShadow: '0 0 60px rgba(99, 102, 241, 0.4), 0 0 120px rgba(6, 182, 212, 0.2)' }}
                            >
                                <span className="text-white font-black text-3xl tracking-tight">H</span>
                            </div>
                        </motion.div>

                        {/* HUSTLERS */}
                        <motion.h1
                            initial={{ opacity: 0, y: 20, letterSpacing: '0.5em' }}
                            animate={
                                phase >= 2
                                    ? { opacity: 1, y: 0, letterSpacing: '0.3em' }
                                    : {}
                            }
                            transition={{ duration: 0.8, ease: 'easeOut' }}
                            className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-2 tracking-[0.3em]"
                        >
                            HUSTLERS
                        </motion.h1>

                        {/* PRODUCTION */}
                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={
                                phase >= 2
                                    ? { opacity: 1, y: 0 }
                                    : {}
                            }
                            transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
                            className="text-sm sm:text-base tracking-[0.6em] uppercase font-medium"
                            style={{
                                background: 'linear-gradient(90deg, #818cf8, #06b6d4, #a78bfa)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                            }}
                        >
                            Production
                        </motion.p>

                        {/* Divider line */}
                        <motion.div
                            initial={{ scaleX: 0 }}
                            animate={phase >= 2 ? { scaleX: 1 } : {}}
                            transition={{ duration: 0.8, delay: 0.5 }}
                            className="w-32 h-px mx-auto mt-6 bg-gradient-to-r from-transparent via-primary/60 to-transparent"
                        />

                        {/* Presents */}
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={phase >= 2 ? { opacity: 0.5 } : {}}
                            transition={{ duration: 0.5, delay: 0.9 }}
                            className="text-xs text-gray-500 mt-4 uppercase tracking-[0.4em]"
                        >
                            presents
                        </motion.p>
                    </div>

                    {/* Skip hint */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: phase >= 2 ? 0.3 : 0 }}
                        transition={{ delay: 1.5 }}
                        className="absolute bottom-8 text-xs text-gray-600 tracking-wider"
                    >
                        Click anywhere to skip
                    </motion.p>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
