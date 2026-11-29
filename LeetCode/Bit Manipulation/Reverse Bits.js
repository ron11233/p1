Reverse bits of a given 32 bits signed integer.

input - int n 
output - int num 
rule: reverse all bits of n 

constraints range of n 

0 <= n <= 2^31 - 2
n is even.

  example (small not 32)
normal 1010 - 0101
tricy 00001 - 10000
edge 0000
        

approaches: 
brute force: 
do tostring to make bits iterable. then go from the last char and put it in first char of new str then make it toint 
time: O(n)
space: O(n)









  /**
 * @param {number} n
 * @return {number}
 */
var reverseBits = function(n) {
    
};
