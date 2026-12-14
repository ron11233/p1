You are given an m x n integer matrix matrix with the following two properties:

Each row is sorted in non-decreasing order.
The first integer of each row is greater than the last integer of the previous row.
Given an integer target, return true if target is in matrix or false otherwise.

You must write a solution in O(log(m * n)) time complexity.




input - m*n 2D sorted array  asc, target int
output - boolean true or false if target in  array


constraints: m,n sizes. can be 0? 
matrix[i][j] range


m == matrix.length
n == matrix[i].length
1 <= m, n <= 100
-104 <= matrix[i][j], target <= 104

examples
2   4  
10  11
15  18

t= 4
return true

-4
t = 3
return false

approaches: 
bruteforce: iterate all m*n array 
time m*n
space O(1)

problem - can use the fact that its sorted
better: binary search on that array 

treat it like flat array. module by columns always will make that. for example 3*2 as example - its 6 slots array middle is 3 - 3%2 = 1 + 3/2 = 1 so 1+1



walkthrough: 
left will be 0
right will be m*n - 1

while right <= left
mid is floor((right + left) / 2).
midRow is mid%n
midColumn = mid/n
if num > target 



  /**
 * @param {number[][]} matrix
 * @param {number} target
 * @return {boolean}
 */
var searchMatrix = function(matrix, target) {  
    let leftIndex = 0;
    const rowsCount = matrix.length;
    const columnsCount = matrix[0].length; 
  
    let rightIndex = (rowsCount * columnsCount) - 1;

    while(leftIndex <= rightIndex){
        const midIndex = Math.floor((rightIndex + leftIndex) / 2);
        const midColumn = midIndex % columnsCount; 
        const midRow = Math.floor(midIndex / columnsCount);  
        const midValue = matrix[midRow][midColumn];

        if(midValue === target){
            return true;
        }else if (midValue < target){
            leftIndex = midIndex + 1;
        }else{
            rightIndex = midIndex - 1;
        }
    }
    return false;
};


