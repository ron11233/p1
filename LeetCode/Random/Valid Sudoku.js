Determine if a 9 x 9 Sudoku board is valid. Only the filled cells need to be validated according to the following rules:

Each row must contain the digits 1-9 without repetition.
Each column must contain the digits 1-9 without repetition.
Each of the nine 3 x 3 sub-boxes of the grid must contain the digits 1-9 without repetition.
Note:

A Sudoku board (partially filled) could be valid but is not necessarily solvable.
Only the filled cells need to be validated according to the mentioned rules.


input- 2d array 
output- boolean
rule: if is valid sudoku. check if 3*3 subboard is valid and row and column.


constraints 
board.length == 9
board[i].length == 9
board[i][j] is a digit 1-9 or '.'.

example 
Input: board = 
[["5","3",".",".","7",".",".",".","."]
,["6",".",".","1","9","5",".",".","."]
,[".","9","8",".",".",".",".","6","."]
,["8",".",".",".","6",".",".",".","3"]
,["4",".",".","8",".","3",".",".","1"]
,["7",".",".",".","2",".",".",".","6"]
,[".","6",".",".",".",".","2","8","."]
,[".",".",".","4","1","9",".",".","5"]
,[".",".",".",".","8",".",".","7","9"]]
Output: true
Example 2:

Input: board = 
[["8","3",".",".","7",".",".",".","."]
,["6",".",".","1","9","5",".",".","."]
,[".","9","8",".",".",".",".","6","."]
,["8",".",".",".","6",".",".",".","3"]
,["4",".",".","8",".","3",".",".","1"]
,["7",".",".",".","2",".",".",".","6"]
,[".","6",".",".",".",".","2","8","."]
,[".",".",".","4","1","9",".",".","5"]
,[".",".",".",".","8",".",".","7","9"]]
Output: false




approaches:
bruteforce: for each cell - first check if duplicates in row then in column then check in his sub-box
r = rowLength, c=columnLength
time: (r*c)*((r+c) + 3*3-inner subarray))
space: O(1)

problem: iterating same cell tons of time

better: 
row -> val col -> val subRowCol -row/3, col/3
time: O(r*c)
space: O(r*c)











  /**
 * @param {character[][]} board
 * @return {boolean}
 */
var isValidSudoku = function(board) {
   const rows = new Map();
   const columns = new Map();
   const subBoxes = new Map();

   for(let rowIndex = 0; rowIndex < board.length; rowIndex++){
       rows.set(rowIndex, new Set());
       const subBoxRow = Math.floor(rowIndex / 3)
       for(let columnIndex = 0; columnIndex < board[0].length; columnIndex++){
           const subBoxColumn = Math.floor(columnIndex / 3)
           const subBoxKey= `${subBoxRow},${subBoxColumn}`;
           if(!columns.has(columnIndex))columns.set(columnIndex, new Set());
           if(!subBoxes.has(subBoxKey))subBoxes.set(subBoxKey, new Set());
         
           const cell = board[rowIndex][columnIndex];
           if(cell === '.') continue
           if(rows.get(rowIndex).has(cell) || columns.get(columnIndex).has(cell) || subBoxes.get(subBoxKey).has(cell))return false;
           rows.get(rowIndex).add(cell);
           columns.get(columnIndex).add(cell);
           subBoxes.get(subBoxKey).add(cell);
       }
   }
    return true;
};


