import { useState, useRef, useCallback, useEffect } from 'react'
import { motion } from 'framer-motion'
import ControlPanel from '../../components/ControlPanel/ControlPanel'
import GraphCanvas from '../../components/GraphCanvas/GraphCanvas'
import ExplanationPanel from '../../components/ExplanationPanel/ExplanationPanel'
import { AnimationController } from '../../utils/animationController'
import { playVisitSound, playDiscoverSound, playCompleteSound } from '../../utils/soundEffects'
import { generateRandomGraph, buildAdjacencyList } from '../../utils/graphGenerator'
import { useTheme } from '../../App'

import { bfs, bfsInfo } from '../../algorithms/bfs'
import { dfs, dfsInfo } from '../../algorithms/dfs'

const algorithmMap = {
    bfs: { fn: bfs, info: bfsInfo },
    dfs: { fn: dfs, info: dfsInfo },
}

const algorithmOptions = [
    { value: 'bfs', label: 'Breadth-First Search' },
    { value: 'dfs', label: 'Depth-First Search' },
]

export default function GraphVisualizer() {
    const { darkMode } = useTheme()
    const [algorithm, setAlgorithm] = useState('bfs')
    const [{ nodes, edges }, setGraph] = useState(() => generateRandomGraph(6))
    const [visitedNodes, setVisitedNodes] = useState(new Set())
    const [currentNode, setCurrentNode] = useState(null)
    const [isPlaying, setIsPlaying] = useState(false)
    const [speed, setSpeed] = useState(50)
    const [currentStep, setCurrentStep] = useState(null)
    const [progress, setProgress] = useState(0)
    const [selectedNode, setSelectedNode] = useState(null)
    const [connectMode, setConnectMode] = useState(false)
    const [startNodeId, setStartNodeId] = useState('0')
    const [canvasSize, setCanvasSize] = useState({ width: 800, height: 500 })

    const controllerRef = useRef(new AnimationController())

    // Responsive canvas
    useEffect(() => {
        const updateSize = () => {
            const w = Math.min(window.innerWidth - 40, 800)
            setCanvasSize({ width: w, height: Math.min(500, w * 0.625) })
        }
        updateSize()
        window.addEventListener('resize', updateSize)
        return () => window.removeEventListener('resize', updateSize)
    }, [])

    const handleStep = useCallback((step, current, total) => {
        setCurrentStep(step)
        setProgress((current / total) * 100)

        if (step.visited) setVisitedNodes(new Set(step.visited))
        if (step.type === 'process') {
            setCurrentNode(step.nodeId)
            playVisitSound()
        }
        if (step.type === 'discover') playDiscoverSound()
        if (step.type === 'complete') setCurrentNode(null)
    }, [])

    const handleComplete = useCallback(() => {
        setIsPlaying(false)
        setCurrentNode(null)
        setProgress(100)
        playCompleteSound()
    }, [])

    const startTraversal = useCallback(() => {
        const controller = controllerRef.current
        const adj = buildAdjacencyList(nodes, edges)
        const algo = algorithmMap[algorithm]

        setVisitedNodes(new Set())
        setCurrentNode(null)

        const steps = algo.fn(adj, startNodeId)
        controller.setSteps(steps)
        controller.setSpeed(speed)
        controller.setCallbacks({ onStep: handleStep, onComplete: handleComplete })

        if (controller.isPaused) {
            controller.resume()
        } else {
            controller.play()
        }
        setIsPlaying(true)
    }, [algorithm, nodes, edges, startNodeId, speed, handleStep, handleComplete])

    const handlePause = useCallback(() => {
        controllerRef.current.pause()
        setIsPlaying(false)
    }, [])

    const handleReset = useCallback(() => {
        controllerRef.current.reset()
        setIsPlaying(false)
        setVisitedNodes(new Set())
        setCurrentNode(null)
        setCurrentStep(null)
        setProgress(0)
    }, [])

    const handleStepForward = useCallback(() => {
        const controller = controllerRef.current
        if (controller.steps.length === 0) {
            const adj = buildAdjacencyList(nodes, edges)
            const algo = algorithmMap[algorithm]
            const steps = algo.fn(adj, startNodeId)
            controller.setSteps(steps)
            controller.setCallbacks({ onStep: handleStep, onComplete: handleComplete })
        }
        controller.step()
    }, [algorithm, nodes, edges, startNodeId, handleStep, handleComplete])

    useEffect(() => {
        controllerRef.current.setSpeed(speed)
    }, [speed])

    useEffect(() => {
        return () => controllerRef.current.pause()
    }, [])

    const handleAddNode = (pos) => {
        if (connectMode) return
        const newId = String(nodes.length)
        setGraph((prev) => ({
            nodes: [...prev.nodes, { id: newId, x: pos.x, y: pos.y }],
            edges: prev.edges,
        }))
    }

    const handleCanvasClick = (node) => {
        if (connectMode) {
            if (!selectedNode) {
                setSelectedNode(node.id)
            } else if (selectedNode !== node.id) {
                const exists = edges.some(
                    (e) =>
                        (e.from === selectedNode && e.to === node.id) ||
                        (e.from === node.id && e.to === selectedNode)
                )
                if (!exists) {
                    const weight = Math.floor(Math.random() * 9) + 1
                    setGraph((prev) => ({
                        nodes: prev.nodes,
                        edges: [...prev.edges, { from: selectedNode, to: node.id, weight }],
                    }))
                }
                setSelectedNode(null)
            }
        } else {
            setStartNodeId(node.id)
        }
    }

    const regenerateGraph = () => {
        handleReset()
        setGraph(generateRandomGraph(6))
        setStartNodeId('0')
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
                        Graph <span className="gradient-text">Visualizer</span>
                    </h1>
                    <p className={`mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        Explore BFS and DFS traversals interactively
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    {/* Canvas */}
                    <div className="lg:col-span-3 space-y-4">
                        <GraphCanvas
                            nodes={nodes}
                            edges={edges}
                            visitedNodes={visitedNodes}
                            currentNode={currentNode}
                            onAddNode={handleAddNode}
                            onCanvasClick={handleCanvasClick}
                            width={canvasSize.width}
                            height={canvasSize.height}
                        />

                        {/* Controls */}
                        <ControlPanel
                            isPlaying={isPlaying}
                            onPlay={startTraversal}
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
                                <div className="flex flex-wrap items-center gap-3">
                                    <div className="flex items-center gap-2">
                                        <label className={`text-xs font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                            Start:
                                        </label>
                                        <select
                                            value={startNodeId}
                                            onChange={(e) => setStartNodeId(e.target.value)}
                                            className={`px-2 py-1 rounded text-xs font-mono ${darkMode
                                                ? 'bg-surface-light/60 text-white border border-primary/20'
                                                : 'bg-gray-100 text-gray-900 border border-gray-200'
                                                }`}
                                        >
                                            {nodes.map((n) => (
                                                <option key={n.id} value={n.id}>Node {n.id}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => setConnectMode(!connectMode)}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all border ${connectMode
                                            ? 'border-green-500/50 text-green-400 bg-green-500/10'
                                            : darkMode
                                                ? 'border-primary/30 text-primary-light hover:bg-primary/10'
                                                : 'border-primary/20 text-primary hover:bg-primary/10'
                                            }`}
                                    >
                                        {connectMode ? '🔗 Connecting...' : '🔗 Connect Nodes'}
                                    </motion.button>

                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={regenerateGraph}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all border ${darkMode
                                            ? 'border-accent/30 text-accent-light hover:bg-accent/10'
                                            : 'border-accent/20 text-cyan-600 hover:bg-accent/10'
                                            }`}
                                    >
                                        🎲 New Graph
                                    </motion.button>
                                </div>
                            }
                        />

                        {/* Instructions */}
                        <div className={`glass rounded-xl p-4 text-xs space-y-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                            <p>💡 <strong>Click</strong> empty space to add a node. <strong>Click</strong> a node to set it as start.</p>
                            <p>💡 Enable <strong>Connect Nodes</strong> mode, then click two nodes to create an edge between them.</p>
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
