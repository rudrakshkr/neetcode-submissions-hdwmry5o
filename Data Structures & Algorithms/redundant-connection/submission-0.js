class Solution {
    /**
     * @param {number[][]} edges
     * @return {number[]}
     */
    findRedundantConnection(edges) {
        function dfs(graph, node, visited) {
            if(visited.has(node)) return;

            visited.add(node);

            for(const neighbor of graph[node]) {
                dfs(graph, neighbor, visited);
            }
        }

        for(let i = edges.length - 1; i >= 0; i--) {
            const removedIndex = i;

            const graph = Array.from({length: edges.length + 1}, () => []);

            for(let j = 0; j < edges.length; j++) {
                if(j === removedIndex) continue;

                const [u, v] = edges[j];

                graph[u].push(v);
                graph[v].push(u);
            }

            const visited = new Set();
            dfs(graph, 1, visited);

            if(visited.size === edges.length) {
                return edges[i];
            }
        }
    }
}
