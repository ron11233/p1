Spiral Matrix


Given an m x n matrix, return all elements of the matrix in spiral order.

input- 2D array 
output- array of ints
rule: ints are in matrix spiral order 

constraints 
m,n >= 1? if n =1 just return from down up up down? 



m == matrix.length
n == matrix[i].length
1 <= m, n <= 10
-100 <= matrix[i][j] <= 100

examples
normal   3   2  5  7
              4    3  2  8 
  5   3  -12 -100 result = [3,2,5,7,8,-100,-12,3,5,4,3,2]

tricky  1
           5
           6 return 1,6,5 ? not sure

edge	5 return 5 | 5  5 -4 -4 return 5, 5 , -4 ,-4 



approaches: 
as of my plan - i will have 4 functions, and keep track of num of loops
iterate right down left up. will have left,right limits that will be adjusted based on num of Loop. 
time: O(n)
space: O(n)











/**
* @param {number[][]} matrix
* @return {number[]}
*/
var spiralOrder = function(matrix) {
	const spiralOrderNums = [];
	


	for(let loopCount = 0; loopCount < ?; loopCount++ ){
		let rowBound = matrix.length - 1 - loopCount; 
		let columnBound = matrix[0].length - 1 - loopCount; 
		
		fillUpperRow(loopCount, rowBound, matrix, spiralOrderNums);
		fillRightColumn(rowBound, columnBound, matrix, spiralOrderNums)
		fillLowerRow(columnBound, rowBound, matrix, spiralOrderNums,loopCount )
		fillLeftColumn(loopCount, columnBound, matrix, spiralOrderNums)
}
  


	return spiralOrderNums;
};


const fillUpperRow = (loopCount, rowBound, matrix, spiralOrderNums){ //returns void
	for(let rowIndex = loopCount; rowIndex < rowBound - 1; rowIndex++){
		const cellValue = matrix[rowIndex][loopCount];
		spiralOrderNums.push(cellValue);	
}
}






const fillRightColumn = (rowBound, columnBound, matrix, spiralOrderNums) => {
	for(let columnIndex = loopCount; columnIndex < columnBound - 1; columnIndex++){
		const cellValue = matrix[rowBound][columnIndex];
		spiralOrderNums.push(cellValue);	
}
}




const fillLowerRow = (columnBound, rowBound, matrix, spiralOrderNums, loopCount){ //returns void
	for(let rowIndex = rowBound; rowIndex > loopCount; rowIndex—-){
		const cellValue = matrix[rowIndex][columnBound];
		spiralOrderNums.push(cellValue);	
}
}




const fillLeftColumn = (loopCount, columnBound, matrix, spiralOrderNums)
	for(let columnIndex = loopCount; columnIndex < columnBound - 1; columnIndex++){
		const cellValue = matrix[rowBound][loopCount];
		spiralOrderNums.push(cellValue);	
}
}

