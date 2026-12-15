Given an array of distinct integers candidates and a target integer target, return a list of all unique combinations of candidates where the chosen numbers sum to target. You may return the combinations in any order.

The same number may be chosen from candidates an unlimited number of times. Two combinations are unique if the frequency of at least one of the chosen numbers is different.

The test cases are generated such that the number of unique combinations that sum up to target is less than 150 combinations for the given input.



input - distinct int array int target
output- all combinations to target
rules: must be unique combinations 

constraints - 
  no combinations - empty array? 
  can candidates be empty? what length and what range of each cell
range of target. 

  
1 <= candidates.length <= 30
2 <= candidates[i] <= 40
All elements of candidates are distinct.
1 <= target <= 40


examples: 
normal: 2,4 t= 8 res 1,1,1,1,1,1,1 1,1,1,1,1,1,2 1,1,1,1,2,2 1,1,1,1,4 4,4 2,2,2,2 2,2,4
tricky: 2,4 t=3 return []
edge: 8 t= 8 return [8]


approaches: 
in each num try both use and skip until sum or below sum. then delete duplicates. 
time: candidates.length^40(maxTarget)/2(minCandidates) + detect dup (im lazy to calc haha)
space:  40(maxTarget)/2(minCandidates) - depth + 

problem: calc all duplicates.
better: 











  /**
 * @param {number[]} candidates
 * @param {number} target
 * @return {number[][]}
 */
var combinationSum = function(candidates, target) {
    const uniqueCombinations = [];        
    findUniqueCombinations(0, [], candidates, target, uniqueCombinations)
    return uniqueCombinations;
};


 const findUniqueCombinations = (candidatesIndex, path, candidates, target, uniqueCombinations) => {
     if(candidatesIndex === candidates.length) return;
     if(target === 0){
         uniqueCombinations.push([...path]);
         return;
     }else if(target < 0) return;

     const currentCandidate = candidates[candidatesIndex]; 

     path.push(currentCandidate);
     findUniqueCombinations(candidatesIndex, path, candidates, target-currentCandidate, uniqueCombinations); //keep
     path.pop()
   
     findUniqueCombinations(candidatesIndex + 1, path, candidates, target, uniqueCombinations); //skip
 }




