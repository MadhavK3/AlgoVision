import { useRef, useEffect, useCallback } from 'react'
import { useTheme } from '../../App'

export default function GraphCanvas({
    nodes,
    edges,
    visitedNodes = new Set(),
    currentNode = null,
    onAddNode,
    onCanvasClick,
    width = 800,
    height = 500,
}) {
    const canvasRef = useRef(null)
    const { darkMode } = useTheme()

    const draw = useCallback(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')
        const dpr = window.devicePixelRatio || 1

        canvas.width = width * dpr
        canvas.height = height * dpr
        canvas.style.width = `${width}px`
        canvas.style.height = `${height}px`
        ctx.scale(dpr, dpr)

        // Background
        ctx.fillStyle = darkMode ? '#0f0a2a' : '#f9fafb'
        ctx.fillRect(0, 0, width, height)

        // Draw edges
        for (const edge of edges) {
            const fromNode = nodes.find((n) => n.id === edge.from)
            const toNode = nodes.find((n) => n.id === edge.to)
            if (!fromNode || !toNode) continue

            ctx.beginPath()
            ctx.moveTo(fromNode.x, fromNode.y)
            ctx.lineTo(toNode.x, toNode.y)
            ctx.strokeStyle = darkMode ? 'rgba(99, 102, 241, 0.3)' : 'rgba(99, 102, 241, 0.4)'
            ctx.lineWidth = 2
            ctx.stroke()

            // Weight label
            if (edge.weight !== undefined) {
                const midX = (fromNode.x + toNode.x) / 2
                const midY = (fromNode.y + toNode.y) / 2
                ctx.fillStyle = darkMode ? '#818cf8' : '#6366f1'
                ctx.font = '12px Inter, sans-serif'
                ctx.textAlign = 'center'
                ctx.textBaseline = 'middle'

                ctx.fillStyle = darkMode ? 'rgba(15, 10, 42, 0.8)' : 'rgba(255, 255, 255, 0.9)'
                ctx.fillRect(midX - 10, midY - 10, 20, 20)
                ctx.fillStyle = darkMode ? '#818cf8' : '#6366f1'
                ctx.fillText(String(edge.weight), midX, midY)
            }
        }

        // Draw nodes
        for (const node of nodes) {
            const isVisited = visitedNodes.has(node.id)
            const isCurrent = currentNode === node.id

            // Glow
            if (isCurrent) {
                ctx.beginPath()
                ctx.arc(node.x, node.y, 28, 0, Math.PI * 2)
                ctx.fillStyle = 'rgba(6, 182, 212, 0.2)'
                ctx.fill()
            }

            // Circle
            ctx.beginPath()
            ctx.arc(node.x, node.y, 20, 0, Math.PI * 2)

            if (isCurrent) {
                ctx.fillStyle = '#06b6d4'
            } else if (isVisited) {
                ctx.fillStyle = '#10b981'
            } else {
                ctx.fillStyle = darkMode ? '#6366f1' : '#818cf8'
            }
            ctx.fill()

            ctx.strokeStyle = darkMode ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.1)'
            ctx.lineWidth = 2
            ctx.stroke()

            // Label
            ctx.fillStyle = '#ffffff'
            ctx.font = 'bold 14px Inter, sans-serif'
            ctx.textAlign = 'center'
            ctx.textBaseline = 'middle'
            ctx.fillText(node.id, node.x, node.y)
        }
    }, [nodes, edges, visitedNodes, currentNode, darkMode, width, height])

    useEffect(() => {
        draw()
    }, [draw])

    const handleClick = (e) => {
        const canvas = canvasRef.current
        if (!canvas) return
        const rect = canvas.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top

        // Check if clicked on existing node
        const clickedNode = nodes.find(
            (n) => Math.sqrt((n.x - x) ** 2 + (n.y - y) ** 2) < 20
        )

        if (clickedNode) {
            if (onCanvasClick) onCanvasClick(clickedNode)
        } else {
            if (onAddNode) onAddNode({ x, y })
        }
    }

    return (
        <div className={`glass rounded-2xl overflow-hidden ${darkMode ? '' : 'bg-white/70'}`}>
            <canvas
                ref={canvasRef}
                onClick={handleClick}
                className="cursor-crosshair w-full"
                style={{ height: `${height}px` }}
            />
            {/* Legend */}
            <div className="flex flex-wrap justify-center gap-4 p-3 border-t border-primary/10">
                <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#6366f1' }} />
                    <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Unvisited</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#06b6d4' }} />
                    <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Current</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#10b981' }} />
                    <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Visited</span>
                </div>
            </div>
        </div>
    )
}
