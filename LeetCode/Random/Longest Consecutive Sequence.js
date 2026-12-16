Given an unsorted array of integers nums, return the length of the longest consecutive elements sequence.

You must write an algorithm that runs in O(n) time.


input - array of nums 
output - int longest cons sequence
rule- 


  constraints: 
nums.length
nums[i].length

0 <= nums.length <= 10^5
-10^9 <= nums[i] <= 10^9

example:
400,20,21,300,19 return 3 
tricky [20,300,21,301,299] return 3
edge [] return 0



approaches:
bruteforce: sort then count 
time nlogn
space 1


better: 
create an empty array filled with 0 length of nums length
iterate through nums. each num -> check num+1, num-1 in array. update only limits in length. 
time: O(n)
space: O(n)

walkthrough:








  /**
 * @param {number[]} nums
 * @return {number}
 */
var longestConsecutive = function(nums) {
    const sequenceCount = new Array(nums.length).fill(0);
    let maxSequence = 0;

    for(let numIndex = 0; numIndex < nums.length; numIndex++){
        const num = nums[numIndex];
        if(numIndex !== 0 && sequenceCount[num - 1] > 0){
            const leftEdgeIndex = numIndex - sequenceCount[num - 1] 
            nums[leftEdgeIndex]++;
            sequenceCount[numIndex] = nums[leftEdgeIndex];
          
        }
        if(numIndex !== nums.length -1 && sequenceCount[num + 1] > 0 ){
            const rightEdgeIndex = numIndex + sequenceCount[num + 1];
            nums[rightEdgeIndex] += sequenceCount[numIndex] || 1;
            sequenceCount[numIndex] = nums[rightEdgeIndex];
        }
       maxSequence = Math.max(maxSequence, sequenceCount[numIndex]);
    }

    
};


