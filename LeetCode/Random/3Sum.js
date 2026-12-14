Given an integer array nums, return all the triplets [nums[i], nums[j], nums[k]] such that i != j, i != k, and j != k, and nums[i] + nums[j] + nums[k] == 0.

Notice that the solution set must not contain duplicate triplets.

input - nums int array
output - array of triplets
rule: sum of each triplet is 0 and they are from diff indexes of nums

constraints:
nums[i] range
nums.length range. what if <3

3 <= nums.length <= 3000
-10^5 <= nums[i] <= 10^5


examples 
[1, 0, -1,1, 2,4, -2] res- [[1,0,-1], [-2,0,2]]
[0,0,0] res [[0,0,0]]

approaches: 
brute force: 
for each first num - run all second num- run all third num. try to add to 0. to avoid duplicates can sort and compare all. or can make map with key as sortedarrayjoined
time: n^3
space: O(1)

problem: iterating each num many times doing same calc

better: 
[-2, -1, -1, 0, 1, 1, 2, 4]
sort - for each num - iterate with 2Sum logic. have left right pointers try get to -num. 
time: nlogn + n^2
space: O(1)




  /**
 * @param {number[]} nums
 * @return {number[][]}
 */
var threeSum = function(nums) {
    const threeSums = [];
    const sortedNums = [...nums].sort((firstNum, secondNum) => firstNum - secondNum  );

    for(let numIndex = 0; numIndex <  sortedNums.length; numIndex++){
         if(numIndex !== 0 && sortedNums[numIndex] === sortedNums[numIndex-1]) continue //avoid duplicates
         const num = sortedNums[numIndex];
         addTriplets(numIndex, sortedNums, num, threeSums);
         
    }
  return threeSums;
};

const addTriplets = (numIndex, sortedNums, num, threeSums) => { // returns void
    let leftIndex = numIndex+1;
    let rightIndex = sortedNums.length - 1; 

    while(leftIndex < rightIndex){
        
        const leftNum = sortedNums[leftIndex];
        const rightNum = sortedNums[rightIndex];
        const sum = leftNum + rightNum + num;
        if(sum === 0){
            threeSums.push([leftNum, rightNum, num]);
            rightIndex--;
            leftIndex++;
            while(leftIndex < rightIndex && sortedNums[leftIndex] === sortedNums[leftIndex-1])leftIndex++
        }else if(sum < 0){
            leftIndex++;
        }else{
            rightIndex--;
        }
    }
}
