Given an integer array nums, return true if you can partition the array into two subsets such that the sum of the elements in both subsets is equal or false otherwise.

input- array of int nums 
output- boolean 
rule: if can partition the array to 2 equal sums

constraints
can be 0 length? can values be negative? 

1 <= nums.length <= 200
1 <= nums[i] <= 100

9
sort? 

1,5, 6, 4,9, 3, 
  
example 1,5,3,8,1 return true; 
tricky 4,5 return false 
edge 5 return false 


approaches: 
brute force: try all possible combinations of splitting the array to 2 
time: n^n 
space: n

problem - iterating each cell many times

better: each partition sum must be totalsum / 2 - which means sum must be even. if sum is odd can early proning. 
so now our goal is finding half that equals totalsum/2 and thats enough. 
i can make a set of all of the sum combinations. if i reach totalsum/2 prone return true; if didnt find return flase

time: unique(n)! 
space: unique(n)!











  /**
 * @param {number[]} nums
 * @return {boolean}
 */
var canPartition = function(nums) {
    const sums = new Set(); 

    const totalSum = nums.reduce((sum, num) => sum + num ,0);

    if(totalSum % 2 !== 0) return false; //early prone 

    const halfSum = totalSum / 2;

    for(const num of nums){
        

        const currentSums = [...sums];
        for(const sum of currentSums){
            sums.add(sum + num);
        }
        sums.add(num);
        if(sums.has(halfSum)) return true;
    }
  
  return false;
};
