export function dijkstra(grid, startNode, endNode) {
    const steps = [];
    const rows = grid.length;
    const cols = grid[0].length;

    const dist = Array.from({ length: rows }, () => Array(cols).fill(Infinity));
    const prev = Array.from({ length: rows }, () => Array(cols).fill(null));
    const visited = Array.from({ length: rows }, () => Array(cols).fill(false));

    dist[startNode.row][startNode.col] = 0;

    const pq = [{ row: startNode.row, col: startNode.col, dist: 0 }];

    const directions = [
        [0, 1], [0, -1], [1, 0], [-1, 0],
    ];

    while (pq.length > 0) {
        pq.sort((a, b) => a.dist - b.dist);
        const { row, col, dist: d } = pq.shift();

        if (visited[row][col]) continue;
        if (grid[row][col] === 'wall') continue;
        visited[row][col] = true;

        steps.push({
            type: 'visit',
            row,
            col,
            distance: d,
            description: `Visiting cell (${row}, ${col}) with distance ${d}`,
        });

        if (row === endNode.row && col === endNode.col) {
            const path = [];
            let current = { row, col };
            while (current) {
                path.unshift(current);
                current = prev[current.row][current.col];
            }

            for (const p of path) {
                steps.push({
                    type: 'path',
                    row: p.row,
                    col: p.col,
                    description: `Shortest path goes through (${p.row}, ${p.col})`,
                });
            }

            steps.push({
                type: 'complete',
                pathLength: d,
                description: `Shortest path found! Distance: ${d}`,
            });

            return steps;
        }

        for (const [dr, dc] of directions) {
            const nr = row + dr;
            const nc = col + dc;

            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && !visited[nr][nc] && grid[nr][nc] !== 'wall') {
                const newDist = d + 1;
                if (newDist < dist[nr][nc]) {
                    dist[nr][nc] = newDist;
                    prev[nr][nc] = { row, col };
                    pq.push({ row: nr, col: nc, dist: newDist });

                    steps.push({
                        type: 'frontier',
                        row: nr,
                        col: nc,
                        distance: newDist,
                        description: `Added (${nr}, ${nc}) to frontier with distance ${newDist}`,
                    });
                }
            }
        }
    }

    steps.push({
        type: 'complete',
        pathLength: -1,
        description: 'No path found!',
    });

    return steps;
}

export const dijkstraInfo = {
    name: "Dijkstra's Algorithm",
    description: "Dijkstra's algorithm finds the shortest path between nodes in a weighted graph. It works by greedily selecting the unvisited node with the smallest distance and updating its neighbors.",
    timeComplexity: { best: 'O(V²)', average: 'O(V²)', worst: 'O(V²)' },
    spaceComplexity: 'O(V)',
    pseudocode: `procedure Dijkstra(G, source)
    dist[source] = 0
    for each vertex v in G do
        if v ≠ source then
            dist[v] = INFINITY
        end if
        add v to priority queue Q
    end for

    while Q is not empty do
        u = vertex with min dist in Q
        remove u from Q
        for each neighbor v of u do
            alt = dist[u] + weight(u, v)
            if alt < dist[v] then
                dist[v] = alt
                prev[v] = u
            end if
        end for
    end while
end procedure`,
    code: `function dijkstra(graph, start, end) {
  const dist = {};
  const prev = {};
  const pq = new PriorityQueue();

  for (const v of graph.vertices) {
    dist[v] = Infinity;
    prev[v] = null;
  }
  dist[start] = 0;
  pq.enqueue(start, 0);

  while (!pq.isEmpty()) {
    const u = pq.dequeue();
    if (u === end) break;

    for (const [v, weight] of graph.neighbors(u)) {
      const alt = dist[u] + weight;
      if (alt < dist[v]) {
        dist[v] = alt;
        prev[v] = u;
        pq.enqueue(v, alt);
      }
    }
  }
  return { dist, prev };
}`,
};
