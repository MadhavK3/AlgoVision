export function generateGrid(rows, cols) {
    const grid = [];
    for (let r = 0; r < rows; r++) {
        const row = [];
        for (let c = 0; c < cols; c++) {
            row.push('empty');
        }
        grid.push(row);
    }
    return grid;
}

export function getDefaultStart(rows) {
    return { row: Math.floor(rows / 2), col: 2 };
}

export function getDefaultEnd(rows, cols) {
    return { row: Math.floor(rows / 2), col: cols - 3 };
}

export function generateMaze(rows, cols) {
    const grid = generateGrid(rows, cols);

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (Math.random() < 0.3) {
                grid[r][c] = 'wall';
            }
        }
    }

    const start = getDefaultStart(rows);
    const end = getDefaultEnd(rows, cols);
    grid[start.row][start.col] = 'empty';
    grid[end.row][end.col] = 'empty';

    const clearAround = (node) => {
        const dirs = [[0, 1], [0, -1], [1, 0], [-1, 0]];
        for (const [dr, dc] of dirs) {
            const nr = node.row + dr;
            const nc = node.col + dc;
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
                grid[nr][nc] = 'empty';
            }
        }
    };
    clearAround(start);
    clearAround(end);

    return grid;
}
