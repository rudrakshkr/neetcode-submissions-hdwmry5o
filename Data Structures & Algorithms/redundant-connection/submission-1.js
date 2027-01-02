// function dfs(graph, node, visited) {
//     if(visited.has(node)) return;

//     visited.add(node);

//     for(const neighbor of graph[node]) {
//         dfs(graph, neighbor, visited);
//     }
// }

// for(let i = edges.length - 1; i >= 0; i--) {
//     const removedIndex = i;

//     const graph = Array.from({length: edges.length + 1}, () => []);

//     for(let j = 0; j < edges.length; j++) {
//         if(j === removedIndex) continue;

//         const [u, v] = edges[j];

//         graph[u].push(v);
//         graph[v].push(u);
//     }

//     const visited = new Set();
//     dfs(graph, 1, visited);

//     if(visited.size === edges.length) {
//         return edges[i];
//     }
// }

class Solution {
    /**
     * @param {number[][]} edges
     * @return {number[]}
     */
    findRedundantConnection(edges) {
        const parent = [];
        const size = [];
        
        for(let i = 0; i <= edges.length; i++) {
            parent.push(i);
            size.push(1);
        }
        
        function union(u, v) {
            const rootU = find(u);
            const rootV = find(v);
        
            // Check whether both roots are equal
        
            if(rootU === rootV) return false;
        
            // Otherwise, connect the two roots
            if(size[rootU] < size[rootV]) {
                parent[rootU] = rootV;
                size[rootV] += size[rootU];
            } else {
                parent[rootV] = rootU;
                size[rootU] += size[rootV];
            }
        
            return true;
        }
        
        function find(node) {
            if(parent[node] === node) {
                return node;
            }

            parent[node] = find(parent[node]);
        
            return parent[node];
        }
        
        for (const [u, v] of edges) {
            // Call union and return the edge if a cycle is detected
            if(!union(u, v)) {
                return [u, v];
            }
        }
        
    }
}
