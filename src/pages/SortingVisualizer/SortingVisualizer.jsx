import { useState, useRef, useCallback, useEffect } from 'react'
import { motion } from 'framer-motion'
import ControlPanel from '../../components/ControlPanel/ControlPanel'
import ArrayCanvas from '../../components/ArrayCanvas/ArrayCanvas'
import ExplanationPanel from '../../components/ExplanationPanel/ExplanationPanel'
import { AnimationController } from '../../utils/animationController'
import { playCompareSound, playSwapSound, playSortedSound, playCompleteSound, playResetSound } from '../../utils/soundEffects'
import { useTheme } from '../../App'

import { bubbleSort, bubbleSortInfo } from '../../algorithms/bubbleSort'
import { selectionSort, selectionSortInfo } from '../../algorithms/selectionSort'
import { insertionSort, insertionSortInfo } from '../../algorithms/insertionSort'
import { mergeSort, mergeSortInfo } from '../../algorithms/mergeSort'
import { quickSort, quickSortInfo } from '../../algorithms/quickSort'

const algorithmMap = {
    bubble: { fn: bubbleSort, info: bubbleSortInfo },
    selection: { fn: selectionSort, info: selectionSortInfo },
    insertion: { fn: insertionSort, info: insertionSortInfo },
    merge: { fn: mergeSort, info: mergeSortInfo },
    quick: { fn: quickSort, info: quickSortInfo },
}

const algorithmOptions = [
    { value: 'bubble', label: 'Bubble Sort' },
    { value: 'selection', label: 'Selection Sort' },
    { value: 'insertion', label: 'Insertion Sort' },
    { value: 'merge', label: 'Merge Sort' },
    { value: 'quick', label: 'Quick Sort' },
]

function generateArray(size) {
    return Array.from({ length: size }, () => Math.floor(Math.random() * 100) + 5)
}

export default function SortingVisualizer() {
    const { darkMode } = useTheme()
    const [algorithm, setAlgorithm] = useState('bubble')
    const [arraySize, setArraySize] = useState(30)
    const [array, setArray] = useState(() => generateArray(30))
    const [comparing, setComparing] = useState([])
    const [swapping, setSwapping] = useState([])
    const [sorted, setSorted] = useState([])
    const [isPlaying, setIsPlaying] = useState(false)
    const [speed, setSpeed] = useState(50)
    const [currentStep, setCurrentStep] = useState(null)
    const [progress, setProgress] = useState(0)

    const controllerRef = useRef(new AnimationController())
    const sortedSetRef = useRef(new Set())

    const handleStep = useCallback((step, current, total) => {
        setArray(step.array)
        setCurrentStep(step)
        setProgress((current / total) * 100)

        if (step.type === 'compare') {
            setComparing(step.indices)
            setSwapping([])
            playCompareSound(step.array[step.indices[0]])
        } else if (step.type === 'swap') {
            setSwapping(step.indices)
            setComparing([])
            playSwapSound(step.array[step.indices[0]])
        } else if (step.type === 'sorted') {
            step.indices.forEach((i) => sortedSetRef.current.add(i))
            setSorted([...sortedSetRef.current])
            setComparing([])
            setSwapping([])
            playSortedSound(step.indices[0], step.array.length)
        }
    }, [])

    const handleComplete = useCallback(() => {
        setIsPlaying(false)
        setComparing([])
        setSwapping([])
        const allIndices = Array.from({ length: array.length }, (_, i) => i)
        setSorted(allIndices)
        setProgress(100)
        playCompleteSound()
    }, [array.length])

    const startSort = useCallback(() => {
        const controller = controllerRef.current
        const algo = algorithmMap[algorithm]
        const steps = algo.fn([...array])

        sortedSetRef.current = new Set()
        setSorted([])
        setComparing([])
        setSwapping([])

        controller.setSteps(steps)
        controller.setSpeed(speed)
        controller.setCallbacks({ onStep: handleStep, onComplete: handleComplete })

        if (controller.isPaused) {
            controller.resume()
        } else {
            controller.play()
        }
        setIsPlaying(true)
    }, [algorithm, array, speed, handleStep, handleComplete])

    const handlePause = useCallback(() => {
        controllerRef.current.pause()
        setIsPlaying(false)
    }, [])

    const handleReset = useCallback(() => {
        controllerRef.current.reset()
        setIsPlaying(false)
        setComparing([])
        setSwapping([])
        setSorted([])
        setCurrentStep(null)
        setProgress(0)
        sortedSetRef.current = new Set()
        setArray(generateArray(arraySize))
    }, [arraySize])

    const handleStepForward = useCallback(() => {
        const controller = controllerRef.current
        if (controller.steps.length === 0) {
            const algo = algorithmMap[algorithm]
            const steps = algo.fn([...array])
            sortedSetRef.current = new Set()
            setSorted([])
            controller.setSteps(steps)
            controller.setCallbacks({ onStep: handleStep, onComplete: handleComplete })
        }
        controller.step()
    }, [algorithm, array, handleStep, handleComplete])

    useEffect(() => {
        controllerRef.current.setSpeed(speed)
    }, [speed])

    useEffect(() => {
        return () => controllerRef.current.pause()
    }, [])

    const randomize = () => {
        controllerRef.current.reset()
        setIsPlaying(false)
        setComparing([])
        setSwapping([])
        setSorted([])
        setCurrentStep(null)
        setProgress(0)
        sortedSetRef.current = new Set()
        setArray(generateArray(arraySize))
    }

    const handleSizeChange = (newSize) => {
        setArraySize(newSize)
        controllerRef.current.reset()
        setIsPlaying(false)
        setComparing([])
        setSwapping([])
        setSorted([])
        setCurrentStep(null)
        setProgress(0)
        sortedSetRef.current = new Set()
        setArray(generateArray(newSize))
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
                        Sorting <span className="gradient-text">Visualizer</span>
                    </h1>
                    <p className={`mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        Watch sorting algorithms in action
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    {/* Main Canvas */}
                    <div className="lg:col-span-3 space-y-4">
                        <ArrayCanvas
                            array={array}
                            comparing={comparing}
                            swapping={swapping}
                            sorted={sorted}
                        />

                        {/* Controls */}
                        <ControlPanel
                            isPlaying={isPlaying}
                            onPlay={startSort}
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
                                <div className="flex flex-wrap items-center gap-4">
                                    <div className="flex items-center gap-3">
                                        <label className={`text-xs font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                            Size: {arraySize}
                                        </label>
                                        <input
                                            type="range"
                                            min="5"
                                            max="100"
                                            value={arraySize}
                                            onChange={(e) => handleSizeChange(Number(e.target.value))}
                                            className="w-24 h-1.5 rounded-full appearance-none cursor-pointer"
                                            style={{
                                                background: `linear-gradient(to right, #06b6d4 0%, #06b6d4 ${((arraySize - 5) / 95) * 100}%, ${darkMode ? '#1e1b4b' : '#e5e7eb'} ${((arraySize - 5) / 95) * 100}%, ${darkMode ? '#1e1b4b' : '#e5e7eb'} 100%)`,
                                            }}
                                        />
                                    </div>
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={randomize}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all border ${darkMode
                                            ? 'border-accent/30 text-accent-light hover:bg-accent/10'
                                            : 'border-accent/20 text-cyan-600 hover:bg-accent/10'
                                            }`}
                                    >
                                        🎲 Randomize
                                    </motion.button>
                                </div>
                            }
                        />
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
