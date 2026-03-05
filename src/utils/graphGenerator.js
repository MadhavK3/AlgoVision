export function generateRandomGraph(nodeCount = 6) {
    const nodes = [];
    const edges = [];
    const centerX = 400;
    const centerY = 300;
    const radius = 200;

    for (let i = 0; i < nodeCount; i++) {
        const angle = (2 * Math.PI * i) / nodeCount;
        const jitterX = (Math.random() - 0.5) * 60;
        const jitterY = (Math.random() - 0.5) * 60;
        nodes.push({
            id: String(i),
            x: centerX + Math.cos(angle) * radius + jitterX,
            y: centerY + Math.sin(angle) * radius + jitterY,
        });
    }

    for (let i = 0; i < nodeCount; i++) {
        const next = (i + 1) % nodeCount;
        edges.push({
            from: String(i),
            to: String(next),
            weight: Math.floor(Math.random() * 9) + 1,
        });
    }

    const extraEdges = Math.floor(nodeCount * 0.5);
    for (let e = 0; e < extraEdges; e++) {
        const from = Math.floor(Math.random() * nodeCount);
        let to = Math.floor(Math.random() * nodeCount);
        while (to === from) {
            to = Math.floor(Math.random() * nodeCount);
        }

        const exists = edges.some(
            (edge) =>
                (edge.from === String(from) && edge.to === String(to)) ||
                (edge.from === String(to) && edge.to === String(from))
        );

        if (!exists) {
            edges.push({
                from: String(from),
                to: String(to),
                weight: Math.floor(Math.random() * 9) + 1,
            });
        }
    }

    return { nodes, edges };
}

export function buildAdjacencyList(nodes, edges) {
    const adj = {};
    for (const node of nodes) {
        adj[node.id] = [];
    }
    for (const edge of edges) {
        adj[edge.from].push(edge.to);
        adj[edge.to].push(edge.from);
    }
    return adj;
}
