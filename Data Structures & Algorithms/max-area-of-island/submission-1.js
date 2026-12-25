class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    maxAreaOfIsland(grid) {
        let ROWS = grid.length;
        let COLS = grid[0].length;
        let max = 0;
        let count = 0;

        function dfs(r, c) {
            if(
                r < 0 || c < 0
                || r >= ROWS || c >= COLS
                || grid[r][c] !== 1
            ) return;
            
            count++;

            grid[r][c] = "#"; // Visited

            dfs(r + 1, c);
            dfs(r - 1, c);
            dfs(r, c + 1);
            dfs(r, c - 1);
        }

        for(let r = 0; r < ROWS; r++) {
            for(let c = 0; c < COLS; c++) {
                if(grid[r][c] === 1) {
                    dfs(r, c);

                    max = Math.max(max, count);
                    count = 0;
                }
            }
        }

        return max;
    }
}
