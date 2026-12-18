Rotate Image

You are given an n x n 2D matrix representing an image, rotate the image by 90 degrees (clockwise).
You have to rotate the image in-place, which means you have to modify the input 2D matrix directly. DO NOT allocate another 2D matrix and do the rotation.


input 2D array n*n
output rotated 90* clock wise inplace

constraints 
can n be 0? 1? n max? 
can cell be nothing other than a number? 

n == matrix.length == matrix[i].length
1 <= n <= 20
-1000 <= matrix[i][j] <= 1000
examples

normal 3 5 8	
	9 4 3
           8 -100 -30 return 8 9 3
		          -100 4  5	
 		         -30   3   8

tricky		44	return 3 4
		33	          3 4

edge		4 return 4

time:O(n^2)
space: O(1)

walkthrough: 
run n-2 times. start at n-1 till 2
for each  n- 
run n times - each take index first rowFirstColumn - first row last column, lastrow last column and switch all 4 then go idx 2. always go with right left up down limits and idx 









/**
* @param {number[][]} matrix
* @return {void} Do not return anything, modify matrix in-place instead.
*/




var rotate = function(matrix) {
   const rowsCount = matrix.length; 


	
    for(let outerIndex = 0; outerIndex < rowsCount; outerIndex++ ){ // outer loop
	const start = outerIndex; 
	const end = rowsCount - 1 - outerIndex; 


	for(let innerIndex = outerIndex; innerIndex <= right; innerIndex++){
		let upperRowCell = matrix[start][start + innerIndex];
		let rightColumnCell = matrix[innerIndex + start][end];
		let bottomRowCell = matrix[end][end -  innerIndex];
		let leftColumnCell = matrix[end- innerIndex][start]


		[upperRowCell, rightColumnCell,bottomRowCell,leftColumnCell] = 
[[ matrix[innerIndex + start][end]], [ matrix[end][end -  innerIndex]], [matrix[end- innerIndex][start]
], [matrix[start][start + innerIndex]]];
  	}
	
	
    }
};

