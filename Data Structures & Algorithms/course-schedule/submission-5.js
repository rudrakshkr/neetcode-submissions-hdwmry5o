class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {boolean}
     */
    canFinish(numCourses, prerequisites) {
        let graph = Array.from({length: numCourses}, () => []);

        for(const [course, pre] of prerequisites) {
            graph[pre].push(course);
        }

        const currentPath = new Set();
        const completed = new Set();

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

            return false;
        }

        for(let i = 0; i < numCourses; i++) {
            if(hasCycle(i)) {
                return false;
            }
        }
        
        return true;
    }
}
