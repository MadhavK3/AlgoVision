import { useState, useRef, useCallback, useEffect } from 'react'
import { motion } from 'framer-motion'
import ControlPanel from '../../components/ControlPanel/ControlPanel'
import ExplanationPanel from '../../components/ExplanationPanel/ExplanationPanel'
import { AnimationController } from '../../utils/animationController'
import { playVisitSound, playDiscoverSound, playPathSound, playCompleteSound } from '../../utils/soundEffects'
import { generateGrid, getDefaultStart, getDefaultEnd, generateMaze } from '../../utils/gridGenerator'
import { useTheme } from '../../App'

import { dijkstra, dijkstraInfo } from '../../algorithms/dijkstra'
import { astar, astarInfo } from '../../algorithms/astar'

const algorithmMap = {
    dijkstra: { fn: dijkstra, info: dijkstraInfo },
    astar: { fn: astar, info: astarInfo },
}

const algorithmOptions = [
    { value: 'dijkstra', label: "Dijkstra's Algorithm" },
    { value: 'astar', label: 'A* Algorithm' },
]

const ROWS = 20
const COLS = 40

export default function PathfindingVisualizer() {
    const { darkMode } = useTheme()
    const [algorithm, setAlgorithm] = useState('dijkstra')
    const [grid, setGrid] = useState(() => generateGrid(ROWS, COLS))
    const [startNode, setStartNode] = useState(() => getDefaultStart(ROWS))
    const [endNode, setEndNode] = useState(() => getDefaultEnd(ROWS, COLS))
    const [visitedCells, setVisitedCells] = useState(new Set())
    const [frontierCells, setFrontierCells] = useState(new Set())
    const [pathCells, setPathCells] = useState(new Set())
    const [isPlaying, setIsPlaying] = useState(false)
    const [speed, setSpeed] = useState(70)
    const [currentStep, setCurrentStep] = useState(null)
    const [progress, setProgress] = useState(0)
    const [mouseDown, setMouseDown] = useState(false)
    const [placeMode, setPlaceMode] = useState('wall') // 'wall', 'start', 'end'

    const controllerRef = useRef(new AnimationController())

    const cellKey = (r, c) => `${r}-${c}`
    const pathStepCountRef = useRef(0)

    const handleStep = useCallback((step, current, total) => {
        setCurrentStep(step)
        setProgress((current / total) * 100)

        const key = cellKey(step.row, step.col)

        if (step.type === 'visit') {
            setVisitedCells((prev) => new Set(prev).add(key))
            setFrontierCells((prev) => {
                const next = new Set(prev)
                next.delete(key)
                return next
            })
            playVisitSound()
        } else if (step.type === 'frontier') {
            setFrontierCells((prev) => new Set(prev).add(key))
            playDiscoverSound()
        } else if (step.type === 'path') {
            setPathCells((prev) => new Set(prev).add(key))
            pathStepCountRef.current++
            playPathSound(pathStepCountRef.current, 30)
        }
    }, [])

    const handleComplete = useCallback(() => {
        setIsPlaying(false)
        setProgress(100)
        pathStepCountRef.current = 0
        playCompleteSound()
    }, [])

    const startPathfinding = useCallback(() => {
        const controller = controllerRef.current
        const algo = algorithmMap[algorithm]

        setVisitedCells(new Set())
        setFrontierCells(new Set())
        setPathCells(new Set())

        const steps = algo.fn(grid, startNode, endNode)
        controller.setSteps(steps)
        controller.setSpeed(speed)
        controller.setCallbacks({ onStep: handleStep, onComplete: handleComplete })

        if (controller.isPaused) {
            controller.resume()
        } else {
            controller.play()
        }
        setIsPlaying(true)
    }, [algorithm, grid, startNode, endNode, speed, handleStep, handleComplete])

    const handlePause = useCallback(() => {
        controllerRef.current.pause()
        setIsPlaying(false)
    }, [])

    const handleReset = useCallback(() => {
        controllerRef.current.reset()
        setIsPlaying(false)
        setVisitedCells(new Set())
        setFrontierCells(new Set())
        setPathCells(new Set())
        setCurrentStep(null)
        setProgress(0)
    }, [])

    const handleStepForward = useCallback(() => {
        const controller = controllerRef.current
        if (controller.steps.length === 0) {
            const algo = algorithmMap[algorithm]
            setVisitedCells(new Set())
            setFrontierCells(new Set())
            setPathCells(new Set())
            const steps = algo.fn(grid, startNode, endNode)
            controller.setSteps(steps)
            controller.setCallbacks({ onStep: handleStep, onComplete: handleComplete })
        }
        controller.step()
    }, [algorithm, grid, startNode, endNode, handleStep, handleComplete])

    useEffect(() => {
        controllerRef.current.setSpeed(speed)
    }, [speed])

    useEffect(() => {
        return () => controllerRef.current.pause()
    }, [])

    const handleCellInteraction = (row, col) => {
        if (isPlaying) return

        if (placeMode === 'start') {
            setStartNode({ row, col })
            setGrid((prev) => {
                const next = prev.map((r) => [...r])
                next[row][col] = 'empty'
                return next
            })
            setPlaceMode('wall')
        } else if (placeMode === 'end') {
            setEndNode({ row, col })
            setGrid((prev) => {
                const next = prev.map((r) => [...r])
                next[row][col] = 'empty'
                return next
            })
            setPlaceMode('wall')
        } else {
            if (row === startNode.row && col === startNode.col) return
            if (row === endNode.row && col === endNode.col) return

            setGrid((prev) => {
                const next = prev.map((r) => [...r])
                next[row][col] = next[row][col] === 'wall' ? 'empty' : 'wall'
                return next
            })
        }
    }

    const getCellColor = (row, col) => {
        if (row === startNode.row && col === startNode.col) return '#22c55e'
        if (row === endNode.row && col === endNode.col) return '#ef4444'

        const key = cellKey(row, col)
        if (pathCells.has(key)) return '#10b981'
        if (visitedCells.has(key)) return '#3b82f6'
        if (frontierCells.has(key)) return '#eab308'
        if (grid[row][col] === 'wall') return darkMode ? '#1e293b' : '#374151'
        return darkMode ? 'rgba(30, 27, 75, 0.3)' : 'rgba(243, 244, 246, 0.8)'
    }

    const clearWalls = () => {
        handleReset()
        setGrid(generateGrid(ROWS, COLS))
    }

    const genMaze = () => {
        handleReset()
        setGrid(generateMaze(ROWS, COLS))
    }

    return (
        <div className="pt-20 px-4 pb-8 min-h-screen">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6"
                >
                    <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        Pathfinding <span className="gradient-text">Visualizer</span>
                    </h1>
                    <p className={`mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        Find the shortest path with Dijkstra and A*
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    {/* Grid */}
                    <div className="lg:col-span-3 space-y-4">
                        <div className={`glass rounded-2xl p-3 overflow-x-auto ${darkMode ? '' : 'bg-white/70'}`}>
                            <div
                                className="grid gap-[1px] mx-auto"
                                style={{
                                    gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))`,
                                    maxWidth: '100%',
                                }}
                                onMouseLeave={() => setMouseDown(false)}
                            >
                                {grid.map((row, rowIdx) =>
                                    row.map((cell, colIdx) => (
                                        <div
                                            key={`${rowIdx}-${colIdx}`}
                                            className="aspect-square rounded-[2px] cursor-pointer transition-colors duration-100"
                                            style={{ backgroundColor: getCellColor(rowIdx, colIdx) }}
                                            onMouseDown={() => {
                                                setMouseDown(true)
                                                handleCellInteraction(rowIdx, colIdx)
                                            }}
                                            onMouseEnter={() => {
                                                if (mouseDown && placeMode === 'wall') {
                                                    handleCellInteraction(rowIdx, colIdx)
                                                }
                                            }}
                                            onMouseUp={() => setMouseDown(false)}
                                        />
                                    ))
                                )}
                            </div>
                        </div>

                        {/* Controls */}
                        <ControlPanel
                            isPlaying={isPlaying}
                            onPlay={startPathfinding}
                            onPause={handlePause}
                            onReset={handleReset}
                            onStep={handleStepForward}
                            speed={speed}
                            onSpeedChange={setSpeed}
                            algorithm={algorithm}
                            onAlgorithmChange={setAlgorithm}
                            algorithms={algorithmOptions}
                            progress={progress}
                            extraControls={
                                <div className="flex flex-wrap items-center gap-2">
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => setPlaceMode('start')}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all border ${placeMode === 'start'
                                            ? 'border-green-500/50 text-green-400 bg-green-500/10'
                                            : darkMode
                                                ? 'border-primary/30 text-primary-light hover:bg-primary/10'
                                                : 'border-primary/20 text-primary hover:bg-primary/10'
                                            }`}
                                    >
                                        📍 Set Start
                                    </motion.button>
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => setPlaceMode('end')}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all border ${placeMode === 'end'
                                            ? 'border-red-500/50 text-red-400 bg-red-500/10'
                                            : darkMode
                                                ? 'border-primary/30 text-primary-light hover:bg-primary/10'
                                                : 'border-primary/20 text-primary hover:bg-primary/10'
                                            }`}
                                    >
                                        🎯 Set End
                                    </motion.button>
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={genMaze}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all border ${darkMode
                                            ? 'border-accent/30 text-accent-light hover:bg-accent/10'
                                            : 'border-accent/20 text-cyan-600 hover:bg-accent/10'
                                            }`}
                                    >
                                        🏗️ Generate Maze
                                    </motion.button>
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={clearWalls}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all border ${darkMode
                                            ? 'border-gray-600 text-gray-400 hover:bg-gray-700/30'
                                            : 'border-gray-300 text-gray-600 hover:bg-gray-100'
                                            }`}
                                    >
                                        🧹 Clear Walls
                                    </motion.button>
                                </div>
                            }
                        />

                        {/* Legend */}
                        <div className={`glass rounded-xl p-3 ${darkMode ? '' : 'bg-white/70'}`}>
                            <div className="flex flex-wrap justify-center gap-4">
                                {[
                                    { color: '#22c55e', label: 'Start' },
                                    { color: '#ef4444', label: 'End' },
                                    { color: darkMode ? '#1e293b' : '#374151', label: 'Wall' },
                                    { color: '#3b82f6', label: 'Visited' },
                                    { color: '#eab308', label: 'Frontier' },
                                    { color: '#10b981', label: 'Path' },
                                ].map((item) => (
                                    <div key={item.label} className="flex items-center gap-1.5">
                                        <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: item.color }} />
                                        <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{item.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Side Panel */}
                    <div className="lg:col-span-1">
                        <ExplanationPanel
                            algorithmInfo={algorithmMap[algorithm].info}
                            currentStep={currentStep}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}
