There is an m x n rectangular island that borders both the Pacific Ocean and Atlantic Ocean. The Pacific Ocean touches the island's left and top edges, and the Atlantic Ocean touches the island's right and bottom edges.

The island is partitioned into a grid of square cells. You are given an m x n integer matrix heights where heights[r][c] represents the height above sea level of the cell at coordinate (r, c).

The island receives a lot of rain, and the rain water can flow to neighboring cells directly north, south, east, and west if the neighboring cell's height is less than or equal to the current cell's height. Water can flow from any cell adjacent to an ocean into the ocean.

Return a 2D list of grid coordinates result where result[i] = [ri, ci] denotes that rain water can flow from cell (ri, ci) to both the Pacific and Atlantic oceans.


input - 2d array heights
output- array with indices that can reach both atlantic and pacific 
rule: can reach only though adjancent with lower height 

constraints
can height be negetive? range? 
m, n range. can be 1? 

m == heights.length
n == heights[r].length
1 <= m, n <= 200
0 <= heights[r][c] <= 10^5

example of leetcode is normal case
tricky: 
edgecase: [[4]] return [[0,0]]

approaches: 
bruteforce: from each and every index try to reach both pacific and atlantic. if reached both add to results
time: (m*n- each cell) * m*n(iterate potentially all other cells) so (m*n)^2
space: m*n depth is max + m*n if all can reach in result - m*n total

problem: traversing each cell many times. 

better: first of all add all cells that directlly touches the oceans to set. pacific set and atlantic set. key - `i,j`
also add them to iterationQueue. pacificIterationQueue and atlantic, visited (one to each). have function that traverses the queue and adds to set each cell with height heigher / equal. at the end 
traverse both sets and add to results the ones in both.

time: m*n 
space: m*n 











  /**
 * @param {number[][]} heights
 * @return {number[][]}
 */


var pacificAtlantic = function(heights) {
  const pacificToExplore = new Queue();
  const canReachPacific = new Set();
  
  const atlanticToExplore = new Queue();
  const canReachAtlantic = new Set();
  
  
  addCanReachPacific(pacificToExplore, canReachPacific, heights);
  addCanReachAtlantic(atlanticToExplore, canReachAtlantic, heights)

  markCanReach(pacificToExplore, canReachPacific, heights);
  markCanReach(atlanticToExplore, canReachAtlantic, heights);

  return findCanReachBoth(canReachPacific, canReachAtlantic)
  
};

const findCanReachBoth = (canReachPacific, canReachAtlantic) => {
    const canReachBoth = [];

    for(const key of canReachPacific){
        if(canReachAtlantic.has(key)){
            const [row, column] = _keyToIndexes(key);
            canReachBoth.push([row, column]);
        }
    }
  return canReachBoth;
}

const _keyToIndexes = (key) => {
    return key.split(',').map(Number);
}

const markCanReach = (cellsToExplore, cellsCanReach, heights) => {
    const directions = [[1,0], [0,1], [-1,0], [0,-1]];
  
     while(!cellsToExplore.isEmpty()){
         const [row, column] = cellsToExplore.dequeue();
         const cellHeight = heights[row][column];
           
         for(const [rowDirection, columnDirection] of directions){
             const newRow = row + rowDirection;
             const newColumn = column + columnDirection
             if(_isInBound(newRow, newColumn, heights) && !cellsCanReach.has(_key(newRow, newColumn)) && heights[newRow][newColumn] >= cellHeight){
                 cellsCanReach.add(_key(newRow, newColumn));
                 cellsToExplore.enqueue([newRow, newColumn]);
             }
         }
     }
}

const _isInBound = (newRow, newColumn, heights) => {
    return newRow >= 0 && newRow < heights.length && newColumn >=0 && newColumn < heights[0].length;
}

 const addCanReachPacific = (pacificToExplore, canReachPacific, heights) => {
     let rowIndex = 0;
     for(let columnIndex = 0; columnIndex < heights[0].length; columnIndex++){
         canReachPacific.add(_key(rowIndex, columnIndex));
         pacificToExplore.enqueue([rowIndex, columnIndex]);
     }

     let columnIndex = 0; 

    for(let rowIndex = 0; rowIndex < heights.length; rowIndex++){
         canReachPacific.add(_key(rowIndex, columnIndex));
         pacificToExplore.enqueue([rowIndex, columnIndex]);
     }
 }


 const addCanReachAtlantic = (atlanticToExplore, canReachAtlantic, heights) => {
     let rowIndex = heights.length - 1;
     for(let columnIndex = 0; columnIndex < heights[0].length; columnIndex++){
         canReachAtlantic.add(_key(rowIndex, columnIndex));
         atlanticToExplore.enqueue([rowIndex, columnIndex]);
     }

     let columnIndex = heights[0].length - 1; 

    for(let rowIndex = 0; rowIndex < heights.length; rowIndex++){
         canReachAtlantic.add(_key(rowIndex, columnIndex));
         atlanticToExplore.enqueue([rowIndex, columnIndex]);
     }
 }

const _key = (rowIndex, columnIndex) => `${rowIndex},${columnIndex}`
