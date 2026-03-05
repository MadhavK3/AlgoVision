export function astar(grid, startNode, endNode) {
    const steps = [];
    const rows = grid.length;
    const cols = grid[0].length;

    function heuristic(a, b) {
        return Math.abs(a.row - b.row) + Math.abs(a.col - b.col);
    }

    const gScore = Array.from({ length: rows }, () => Array(cols).fill(Infinity));
    const fScore = Array.from({ length: rows }, () => Array(cols).fill(Infinity));
    const prev = Array.from({ length: rows }, () => Array(cols).fill(null));
    const visited = Array.from({ length: rows }, () => Array(cols).fill(false));

    gScore[startNode.row][startNode.col] = 0;
    fScore[startNode.row][startNode.col] = heuristic(startNode, endNode);

    const openSet = [{ row: startNode.row, col: startNode.col, f: fScore[startNode.row][startNode.col] }];

    const directions = [
        [0, 1], [0, -1], [1, 0], [-1, 0],
    ];

    while (openSet.length > 0) {
        openSet.sort((a, b) => a.f - b.f);
        const { row, col } = openSet.shift();

        if (visited[row][col]) continue;
        if (grid[row][col] === 'wall') continue;
        visited[row][col] = true;

        steps.push({
            type: 'visit',
            row,
            col,
            gScore: gScore[row][col],
            fScore: fScore[row][col],
            description: `Visiting cell (${row}, ${col}) — g: ${gScore[row][col]}, f: ${fScore[row][col]}`,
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
                pathLength: gScore[row][col],
                description: `Path found! Distance: ${gScore[row][col]}`,
            });

            return steps;
        }

        for (const [dr, dc] of directions) {
            const nr = row + dr;
            const nc = col + dc;

            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && !visited[nr][nc] && grid[nr][nc] !== 'wall') {
                const tentativeG = gScore[row][col] + 1;

                if (tentativeG < gScore[nr][nc]) {
                    gScore[nr][nc] = tentativeG;
                    fScore[nr][nc] = tentativeG + heuristic({ row: nr, col: nc }, endNode);
                    prev[nr][nc] = { row, col };
                    openSet.push({ row: nr, col: nc, f: fScore[nr][nc] });

                    steps.push({
                        type: 'frontier',
                        row: nr,
                        col: nc,
                        gScore: tentativeG,
                        fScore: fScore[nr][nc],
                        description: `Added (${nr}, ${nc}) to frontier — g: ${tentativeG}, h: ${heuristic({ row: nr, col: nc }, endNode)}`,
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

export const astarInfo = {
    name: 'A* Algorithm',
    description: 'A* is an informed search algorithm that uses heuristics to find the shortest path more efficiently than Dijkstra. It combines the actual cost from the start (g) with an estimated cost to the goal (h).',
    timeComplexity: { best: 'O(E)', average: 'O(E log V)', worst: 'O(V²)' },
    spaceComplexity: 'O(V)',
    pseudocode: `procedure AStar(G, start, goal)
    openSet = {start}
    gScore[start] = 0
    fScore[start] = heuristic(start, goal)

    while openSet is not empty do
        current = node in openSet with lowest fScore
        if current = goal then
            return reconstruct_path(current)
        end if

        remove current from openSet
        for each neighbor of current do
            tentative_g = gScore[current] + d(current, neighbor)
            if tentative_g < gScore[neighbor] then
                prev[neighbor] = current
                gScore[neighbor] = tentative_g
                fScore[neighbor] = gScore[neighbor] + h(neighbor, goal)
                add neighbor to openSet
            end if
        end for
    end while
    return failure
end procedure`,
    code: `function aStar(graph, start, goal) {
  const openSet = new PriorityQueue();
  const gScore = { [start]: 0 };
  const fScore = { [start]: heuristic(start, goal) };
  openSet.enqueue(start, fScore[start]);

  while (!openSet.isEmpty()) {
    const current = openSet.dequeue();
    if (current === goal) return reconstructPath(prev, current);

    for (const [neighbor, cost] of graph.neighbors(current)) {
      const tentativeG = gScore[current] + cost;
      if (tentativeG < (gScore[neighbor] ?? Infinity)) {
        gScore[neighbor] = tentativeG;
        fScore[neighbor] = tentativeG + heuristic(neighbor, goal);
        prev[neighbor] = current;
        openSet.enqueue(neighbor, fScore[neighbor]);
      }
    }
  }
  return null;
}`,
};
