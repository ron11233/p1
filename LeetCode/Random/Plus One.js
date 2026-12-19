You are given a large integer represented as an integer array digits, where each digits[i] is the ith digit of the integer. The digits are ordered from most significant to least significant in left-to-right order. The large integer does not contain any leading 0's.

Increment the large integer by one and return the resulting array of digits.






input- int array
output- int array
rule: return the array after inc of 1

constraints
can array be empty? is array must be a valid number? it is be negative? 0 ? 

  1 <= digits.length <= 100
0 <= digits[i] <= 9
digits does not contain any leading 0's.

example 
  normal  [4,5,9,9] return [4,6,0,0]
tricky [9] return [1,0]
edge 0 return 1 | [99] return [1,0,0]

approaches: 
bruteforce: go from last array item to first. 1 function will check if we need to add another slot (all array is 9) or not. second iteration will either start with 1 and then push all nums from last to first. if 9 make 0 and carry one until not 9 and add the 1. if its all 9 make all 0 and add 1 at start 

time: O(n)
space: O(n)










  /**
 * @param {number[]} digits
 * @return {number[]}
 */
var plusOne = function(digits) {
    const indexToInc = findIndexToInc(digits)

    if(indexToInc === -1){
        return [1, ...digits.map(() => 0)];
    }else{
        digits[indexToInc]++;
    }
  return digits;
};


const findIndexToInc = (digits) => { //returns int

    for(let digitIndex = digits.length -1; digitIndex >= 0; digitIndex-- ){  
        const digit = digits[digitIndex];
        if(digit !== 9) return digitIndex;
        digits[digitIndex] = 0;
    }
  return -1;
}
