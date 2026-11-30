class Solution {
    /**
     * @param {number} n
     * @return {string[]}
     */
    generateParenthesis(n) {
        const result = [];
        let current = "";

        function backtrack(open, close) {
            if(open === n && close === n) {
                result.push(current);
                return;
            }
            
            // Adding opening paranthesis
            if(open < n) {
                current += "("

                backtrack(open + 1, close);

                current = current.slice(0, -1);
            }

            // Adding closing paranthesis
            if(close < open) {
                current += ")"

                backtrack(open, close + 1);

                current = current.slice(0, -1);
            }
        }

        backtrack(0, 0);

        return result;
    }
}
