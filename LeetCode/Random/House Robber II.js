You are a professional robber planning to rob houses along a street. Each house has a certain amount of money stashed. All houses at this place are arranged in a circle. That means the first house is the neighbor of the last one. Meanwhile, adjacent houses have a security system connected, and it will automatically contact the police if two adjacent houses were broken into on the same night.

Given an integer array nums representing the amount of money of each house, return the maximum amount of money you can rob tonight without alerting the police.



input - array of int nums
output- int max amount of money can rob 
rule: can't rob 2 adjacent cells. first and last cells are connected (circular)

constraints: 
can have negetive values in nums[i] ? whats range
nums.length range? can be 0? 

1 <= nums.length <= 100
0 <= nums[i] <= 1000



exanple
normal: 3,2,1,7,2 res = 10
tricky: 3,5,1 ret 5
edge: 3,4 return 4 | 4 return 4 

approaches: 
brute force: try all combinations. try for each num both skip and keep. and return max of both. make 2 runs. 1 without first element 1 without last to avoid first last robs. 
time: 2^nums.length 
space: nums.length

problem: we calc same thing many times. 

better: use memo to remember the position and max val we can get out of it key-index value- maxRob. 
time: nums.length
space: nums.length 

optimized 1D DP. go from last house to first. init the n+1 as 0. either take this + 2steps before or only 1 step before max of them, 0 is the answer. 




walkthrough:



  /**
 * @param {number[]} nums
 * @return {number}
 */
var rob = function(nums) {
    if(nums.length === 1) return nums[0];
    const maxRobWithFirstElment = maxRob(nums.slice(1,nums.length), 0);
    const maxRobWithLastElement = maxRob(nums.slice(0, nums.length-1), 0);
    return Math.max(maxRobWithFirstElment, maxRobWithLastElement);
};


const maxRob = (nums, numIndex, maxRobFromIndex = new Map()) => {
    if(maxRobFromIndex.has(numIndex)) return maxRobFromIndex.get(numIndex);
    if(numIndex >= nums.length) return 0;
  
    const currentNum = nums[numIndex];
    const maxRobFromHere = Math.max(maxRob(nums,numIndex + 1, maxRobFromIndex ),currentNum + maxRob(nums,numIndex + 2, maxRobFromIndex))
    maxRobFromIndex.set(numIndex,maxRobFromHere);
    return maxRobFromHere;
}





