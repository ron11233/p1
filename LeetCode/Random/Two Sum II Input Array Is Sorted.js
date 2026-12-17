You are given a 1-indexed array of integers numbers that is already sorted in non-decreasing order.

Find two numbers such that they add up to a specific target number. Let these two numbers be numbers[index1] and numbers[index2] where 1 <= index1 < index2 <= numbers.length.

Return the indices of the two numbers index1 and index2 as an integer array [index1, index2] of length 2.

The tests are generated such that there is exactly one solution. You may not use the same element twice.

Your solution must use only constant extra space.


input-  int sorted numbers int target 
output - array of 2 indices that sum up to target
rule: array is sorted already asc

constraints
what if no 2 nums add up to target?
can target be negetive/ 0? can numbers[i] be negative? / 0 
  can numbers.length be less than 2? 

  
2 <= numbers.length <= 3 * 10^4
-1000 <= numbers[i] <= 1000
numbers is sorted in non-decreasing order.
-1000 <= target <= 1000
The tests are generated such that there is exactly one solution.


example
normal -11, -1, 1, 2, 4 t = -10 return [0,1]
tricky -2, -1, 0  t= -1 return [1,2]
edge -2,-1 t=-3 return  0,1 


approaches: 
brute force- check all 2 nums combinations - n^2 
better: first iterate array to save key-num value-index. then u can O(n) time.
Best: lets see if we can make it more efficient. we know array is sorted. we can do 2 pointers - right and left. if sum smaller than target go right with left pointer else go left with right pointer (if not equal)
this is also O(n) time with O(1) space. 
somethign tells me binary search for some reason, even tho its also not constant time. oh, now i see constant extra space. that means pointers do work.



  /**
 * @param {number[]} numbers
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(numbers, target) {
    let leftPointer = 0;
    let rightPointer = numbers.length-1;

    while(leftPointer < rightPointer){
        const currentSum = numbers[leftPointer] + numbers[rightPointer];
        if(currentSum === target) {
          return [leftPointer+1, rightPointer+1];
        }else if(currentSum < target){
            leftPointer++;
        }else{
            rightPointer--;
        }
        
    }
    return;
};
