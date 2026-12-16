You are given an integer array nums. You are initially positioned at the array's first index, and each element in the array represents your maximum jump length at that position.

Return true if you can reach the last index, or false otherwise.


input- array int nums
output- boolean 
rule: if can reach to last index exactly

constraints: 
can num[i] have 0?negetive? range of nums[i]
nums.length range. can be 0? can be 1? if 1 immidiatly true? 


1 <= nums.length <= 10^4
0 <= nums[i] <= 10^5

example 
normal 2,1,2,2,0 ret true
tricky: 0 0 return false | 1 0 return false
edge: 4 ret true | 0 return true



approaches: 
brute force: every step try all steps from 1 to value of current step. if reached last return true. 
time: (10^5-possible max jump)^(10^4-length)
space: 10^5 - choose 1 jump over 10^4 steps. depth is 10^4. 

problem: calc same problem many times

better: memo results-  key: numIndex - value: canReachEnd(boolean)
time: 10^4 
space: 10^4 

problem: still depth can be dangerous for stack overflow in recursion

optimized: 1D DP 
go from last step. n spot starts at true. start running from n-1   till 0. each cell check if 1 of the values from 1 to max jump has true. if does we are true also. return 0

time:10^4
space: 10^4
same as better but its iterative way so no stack overflow





  /**
 * @param {number[]} nums
 * @return {boolean}
 */
var canJump = function(nums) {
    return canReachEnd(nums, 0);
};

const canReachEnd = (nums, numIndex, canReachFromHere = new Map()) => {
    if(numIndex === nums.length - 1) return true; 
    if(numIndex > nums.length - 1) return false;
    if(canReachFromHere.has(numIndex)) return canReachFromHere.get(numIndex);

  
    const maxJump = nums[numIndex];
    for(let currentJump = 1; currentJump <= maxJump; currentJump++){
        if(canReachEnd(nums, currentJump+numIndex, canReachFromHere)){
            canReachFromHere.set(numIndex, true);
            return true;
        }
    }
  
    canReachFromHere.set(numIndex, false);
    return false;
}


