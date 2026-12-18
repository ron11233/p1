Given an m x n integer matrix matrix, if an element is 0, set its entire row and column to 0's.
You must do it in place.





  










/**
 * @param {number[][]} matrix
 * @return {void} Do not return anything, modify matrix in-place instead.
 */
var setZeroes = function(matrix) {
    
    for(let row = 0; row < matrix.length; row++){
        for(let column = 0; column < matrix[0].length; column++){
            if(matrix[row][column] === 0){
                fillInfected(row, column, matrix);
            }
        }
    }

    changeInfectedToZeors(matrix);
};

const changeInfectedToZeors = (matrix) => {
    for(let row = 0; row < matrix.length; row++){
        for(let column = 0; column < matrix[0].length; column++){
            if(matrix[row][column] === "X"){
                matrix[row][column] = 0;
            }
        }
    }
}

const fillInfected = (row, column, matrix) => { //returns void fill -1 for all row col 
    for(let currentRow = 0; currentRow < matrix.length; currentRow++){ //infect row
        if(matrix[currentRow][column] !== 0){
          matrix[currentRow][column] = "X";  
        } 
    }
    for(let currentColumn = 0; currentColumn < matrix[0].length; currentColumn++){ //infect column
        if(matrix[row][currentColumn] !== 0){
          matrix[row][currentColumn] = "X";  
        } 
    }
}
