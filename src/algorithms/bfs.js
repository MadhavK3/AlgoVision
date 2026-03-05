export function bfs(graph, startId) {
    const steps = [];
    const visited = new Set();
    const queue = [startId];
    visited.add(startId);

    steps.push({
        type: 'visit',
        nodeId: startId,
        visited: new Set(visited),
        queue: [...queue],
        description: `Starting BFS from node ${startId}. Added to queue.`,
    });

    while (queue.length > 0) {
        const current = queue.shift();

        steps.push({
            type: 'process',
            nodeId: current,
            visited: new Set(visited),
            queue: [...queue],
            description: `Processing node ${current}. Dequeued from front.`,
        });

        const neighbors = graph[current] || [];
        for (const neighbor of neighbors) {
            const neighborId = typeof neighbor === 'object' ? neighbor.id : neighbor;
            if (!visited.has(neighborId)) {
                visited.add(neighborId);
                queue.push(neighborId);

                steps.push({
                    type: 'discover',
                    nodeId: neighborId,
                    parentId: current,
                    visited: new Set(visited),
                    queue: [...queue],
                    description: `Discovered node ${neighborId} via node ${current}. Added to queue.`,
                });
            }
        }
    }

    steps.push({
        type: 'complete',
        visited: new Set(visited),
        description: `BFS complete. Visited ${visited.size} nodes.`,
    });

    return steps;
}

export const bfsInfo = {
    name: 'Breadth-First Search',
    description: 'BFS explores the graph level by level, visiting all neighbors of a node before moving to the next level. It uses a queue data structure to maintain the order of exploration.',
    timeComplexity: { best: 'O(V + E)', average: 'O(V + E)', worst: 'O(V + E)' },
    spaceComplexity: 'O(V)',
    pseudocode: `procedure BFS(G, start)
    create queue Q
    mark start as visited
    enqueue start into Q
    while Q is not empty do
        v = dequeue from Q
        for each neighbor w of v do
            if w is not visited then
                mark w as visited
                enqueue w into Q
            end if
        end for
    end while
end procedure`,
    code: `function bfs(graph, start) {
  const visited = new Set();
  const queue = [start];
  visited.add(start);

  while (queue.length > 0) {
    const current = queue.shift();
    for (const neighbor of graph[current]) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }
  return visited;
}`,
};
