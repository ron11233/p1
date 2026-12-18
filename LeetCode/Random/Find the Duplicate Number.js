Given an array of integers nums containing n + 1 integers where each integer is in the range [1, n] inclusive.

There is only one repeated number in nums, return this repeated number.

You must solve the problem without modifying the array nums and using only constant extra space.

n=2
1,2,2 

input- int array
output- int num
rule: the repeating num

constraints 
can num length? be 0/1

1 <= n <= 10^5
nums.length == n + 1
1 <= nums[i] <= n
All the integers in nums appear only once except for precisely one integer which appears two or more times.

example
normal 4,3,1,2,3 return 3
tricky 
edge 1,1 return 1

approaches: 
brute force- create array length num.length with boolean didSee. if go on didsee already return. 
  time O(n) 
space: O(n)

problem - must solve with const space 

better: i could also sort the array 
time: nlogn
space: O(1)

problem:  cannot modify the array

optimal: 
sum up all nums in array and all nums from 1 to n then the difference is the naswer
time :O(n)
spaceO(1) cazablanca! buya!
i did it then figured i understood the question wrong. there can be any num between 1-n and the dup num can be dup multiple times





  /**
 * @param {number[]} nums
 * @return {number}
 */
var findDuplicate = function(nums) {

    let totalSum = 0;
    let noDuplicatesSum = 0

    for(let numsIndex = 0; numIndex < nums.length; numIndex++){
        const num = nums[numIndex]; 
        totalSum += num 
        noDuplicatesSum += numIndex; 
    }
    return totalSum - noDuplicatesSum;
};
