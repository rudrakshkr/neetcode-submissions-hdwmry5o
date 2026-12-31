class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {number[]}
     */
    findOrder(numCourses, prerequisites) {
        let graph = Array.from({length: numCourses}, () => []);

        for(const [course, pre] of prerequisites) {
            graph[pre].push(course)
        }

        const currentPath = new Set();
        const completed = new Set();
        const order = [];

        function hasCycle(course) {
            if(currentPath.has(course)) return true;
            if(completed.has(course)) return false;

            currentPath.add(course);

            for(const neighbor of graph[course]) {
                if(hasCycle(neighbor)) {
                    return true;
                }
            }

            currentPath.delete(course);
            completed.add(course);
            order.push(course);
            
            return false;
        }

        for(let i = 0; i < numCourses; i++) {
            if(hasCycle(i)) {
                return [];
            }
        }

        return order.reverse();
    }
}
