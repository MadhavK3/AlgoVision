export function dfs(graph, startId) {
    const steps = [];
    const visited = new Set();
    const stack = [startId];

    steps.push({
        type: 'visit',
        nodeId: startId,
        visited: new Set(visited),
        stack: [...stack],
        description: `Starting DFS from node ${startId}. Pushed to stack.`,
    });

    while (stack.length > 0) {
        const current = stack.pop();

        if (visited.has(current)) continue;
        visited.add(current);

        steps.push({
            type: 'process',
            nodeId: current,
            visited: new Set(visited),
            stack: [...stack],
            description: `Processing node ${current}. Popped from stack.`,
        });

        const neighbors = graph[current] || [];
        for (let i = neighbors.length - 1; i >= 0; i--) {
            const neighbor = neighbors[i];
            const neighborId = typeof neighbor === 'object' ? neighbor.id : neighbor;
            if (!visited.has(neighborId)) {
                stack.push(neighborId);

                steps.push({
                    type: 'discover',
                    nodeId: neighborId,
                    parentId: current,
                    visited: new Set(visited),
                    stack: [...stack],
                    description: `Discovered node ${neighborId} via node ${current}. Pushed to stack.`,
                });
            }
        }
    }

    steps.push({
        type: 'complete',
        visited: new Set(visited),
        description: `DFS complete. Visited ${visited.size} nodes.`,
    });

    return steps;
}

export const dfsInfo = {
    name: 'Depth-First Search',
    description: 'DFS explores the graph by going as deep as possible along each branch before backtracking. It uses a stack (or recursion) to track the exploration path.',
    timeComplexity: { best: 'O(V + E)', average: 'O(V + E)', worst: 'O(V + E)' },
    spaceComplexity: 'O(V)',
    pseudocode: `procedure DFS(G, start)
    create stack S
    push start onto S
    while S is not empty do
        v = pop from S
        if v is not visited then
            mark v as visited
            for each neighbor w of v do
                if w is not visited then
                    push w onto S
                end if
            end for
        end if
    end while
end procedure`,
    code: `function dfs(graph, start) {
  const visited = new Set();
  const stack = [start];

  while (stack.length > 0) {
    const current = stack.pop();
    if (visited.has(current)) continue;
    visited.add(current);
    for (const neighbor of graph[current]) {
      if (!visited.has(neighbor)) {
        stack.push(neighbor);
      }
    }
  }
  return visited;
}`,
};
