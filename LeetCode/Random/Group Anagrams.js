Given an array of strings strs, group the anagrams together. You can return the answer in any order.

input - strs array
output- array of anagrams
rule: group anagrams in same slot of array

constraints 
array length can be 0 / 1? 
strs[i][j] only small english letters? 
can be empty str? 

  1 <= strs.length <= 104
0 <= strs[i].length <= 100
strs[i] consists of lowercase English letters.

  

examples

Input: strs = ["eat","tea","tan","ate","nat","bat"]

Output: [["bat"],["nat","tan"],["ate","eat","tea"]]

Example 2:

Input: strs = [""]

Output: [[""]]

Example 3:

Input: strs = ["a"]

Output: [["a"]]

approaches: 
brute force: iterate strs - for each str - check against all other strs with opposite indexes. 

  strs.length = s
max str[i].length = c (max 100)
  
time: s^2*c^2
result space: s*c
extra space: O(1)  

problem - iterating each str many times

better: sort each str[i], then keep in key:value store. key - storredStr: [str[i]]

time: s*c
space: s*c

walkthrough:






  /**
 * @param {string[]} strs
 * @return {string[][]}
 */
var groupAnagrams = function(strs) {
    const matchingAnagrams = new Map();

    fillAnagrams(strs, matchingAnagrams) // returns void

    const anagramsArray = anagramsMapToArray(matchingAnagrams) // array of anagrams
    return anagramsArray;
};


const fillAnagrams = (strs, matchingAnagrams) => {
    for(const str of strs){
        const sortedStr = str.split('').sort().join('');
        if(!matchingAnagrams.has(sortedStr)) matchingAnagrams.set(sortedStr, []);
        matchingAnagrams.get(sortedStr).push(str);
    }
}

const anagramsMapToArray = (matchingAnagrams) => {
    const anagramsArray = [];

    for(const anagrams of matchingAnagrams.values()){
        anagramsArray.push(anagrams);
    }
   return anagramsArray;
}

verifications: 




