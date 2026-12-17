Given an integer array nums, return true if you can partition the array into two subsets such that the sum of the elements in both subsets is equal or false otherwise.



input - array of ints
output- boolean
rule: can partition the array such that both parts have same sum


constraints 
can nums be empty? 
can nums be only 1 cell?
can have negetive numbers? 

1 <= nums.length <= 200
1 <= nums[i] <= 100

example 
normal 2,4,1,3,4 return true [4,3] [4,1,2]
tricky 4, 5 return false 1,1,1,1,1 return false
edge 5 return false

approaches:
brute force: try every possible combination of partitioning
time: n ^ n
space: O(1)


problem super duper inefficient- calculating many uncessary partitions. and walking thorugh same cell buillions of times

better: 
i've noticed i need half exactly of the current sum. meaning - if there's odd num cannot immidietly. then need to find way to reach the half sum exactly. 
  now what happens in my mind is like the problem on K sum.  
  i thought about start adding from index 0. keeping in map the nums i used and frequence. then when i reach number more than half - i check if i used the num halfSum-currentsum. if i did i can remove it and i finished the task it works. but then i think what if i need to remove 2 nums ? then its going back to Ksum again.









  /**
 * @param {number[]} nums
 * @return {boolean}
 */
var canPartition = function(nums) {
    const sumsSet = new Set();  
    sumsSet.add(0);
    let totalSum = 0;
  
    for(const num of nums){
        addNumToSet(num, sumsSet);
        totalSum+= num;
    }

   if(totalSum % 2 !== 0) return false;
  
   return sumsSet.has(totalSum/2);
};

const addNumToSet = (num, sumsSet) => { // returns void
    const currentSets = [...sumsSet]
    for(const sum of currentSets){
      sumsSet.add(sum+num);
    }
}

