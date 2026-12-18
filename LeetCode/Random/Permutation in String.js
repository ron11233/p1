Given two strings s1 and s2, return true if s2 contains a permutation of s1, or false otherwise.

In other words, return true if one of s1's permutations is the substring of s2.


input- 2 strs 
output- boolean 
rule: check if any s2 substring can be premutated of s1

constraints 
s1length s2length and chars 

1 <= s1.length, s2.length <= 10^4
s1 and s2 consist of lowercase English letters.


examples

normal s1- "pd" s2- "pxadpk" ret true
tricky apb, abp return true | s1- "ax" s2-adx return false;
edge s1- a, s2- b return false;

approaches: 
brute force- build all substrings in s2 of size s1. then check for each substring - all premutations of s1. 
  
time: s2.length^s2.length (build all substrings) * s1.length^s1.length(all premutations)
space: O(1)

problem - so many problems lol. first of all - building same premutation of s1 many times. 

better: this is premutations problem - in premutations what metters is only letter counts and ocurrances. first of all build that for s1 with array from 0 - 26 with occurances as bucketOccurances. 
now - we want substring which means we cant do jumps - so we can use rolling window of s1.length size. each time iterate the window and check if it matches s1. 
time: s1.length + s2.length(allWindows)*s1.length(buildAndCheckPremutation)
space: O(26) = o(1)








/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
const LOWER_CASE_COUNT = 26;
var checkInclusion = function(s1, s2) {
    const firstStrOccurancesBucket = buildOccurancesBucket(s1);
  
    let strLeftIndex = 0;
    let strRightIndex = s1.length; 
    while(strRightIndex <= s2.length){
        const currentStr = s2.slice(strLeftIndex, strRightIndex);

        const currentBucketOccurances = buildOccurancesBucket(currentStr);
        if(isMatchingBuckets(firstStrOccurancesBucket,currentBucketOccurances)) return true;

        strLeftIndex++
       strRightIndex++
    }

  return false;
};

const buildOccurancesBucket = (str) => { // returns array length 26 (0-25) of int occurances
    
    const occurancesBucket = new Array(LOWER_CASE_COUNT).fill(0);

    for(const char of str){
        const charToNum = char.charCodeAt(0) - 'a'.charCodeAt(0);
        occurancesBucket[charToNum]++;
    }
    return occurancesBucket;
}


const isMatchingBuckets = (firstStrOccurancesBucket,currentBucketOccurances) => { //reeturns boolean
    for(let charIndex = 0; charIndex < LOWER_CASE_COUNT; charIndex++  ){
        if(firstStrOccurancesBucket[charIndex] !== currentBucketOccurances[charIndex])return false
    }
  return true;
}
