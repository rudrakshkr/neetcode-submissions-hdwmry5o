class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    orangesRotting(grid) {
        let ROWS = grid.length;
        let COLS = grid[0].length;

        let queue = [];
        let fresh = 0;
        let minutes = 0;

        const directions = [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1]
        ];

        for(let r = 0; r < ROWS; r++) {
            for(let c = 0; c < COLS; c++) {
                if(grid[r][c] === 1) {
                    fresh += 1;
                }
                else if(grid[r][c] === 2) {
                    queue.push([r, c]);
                }
            }
        }
        
        function rotNeighbor(r, c) {
            if(
                r < 0 || c < 0 
                || r >= ROWS || c >= COLS
                || grid[r][c] !== 1
            ) return;

            grid[r][c] = 2;

            fresh -= 1;

            queue.push([r,c]);
        }

        let head = 0;

        while(head < queue.length && fresh > 0) {
            let levelSize = queue.length - head;

            for(let i = 0; i < levelSize; i++) {
                const [r, c] = queue[head];

                for(let [dr, dc] of directions) {
                    let nextRow = dr + r;
                    let nextCol = dc + c;

                    rotNeighbor(nextRow, nextCol);
                }
                head++;
            }

            minutes += 1;
        }

        return fresh === 0 ? minutes : -1;
    }
}
