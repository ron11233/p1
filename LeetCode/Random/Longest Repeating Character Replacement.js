You are given a string s and an integer k. You can choose any character of the string and change it to any other uppercase English character. You can perform this operation at most k times.

Return the length of the longest substring containing the same letter you can get after performing the above operations.


input- string s and int k 
output - int length 
rule: longest substring with k operations at most

constraints 
can k be 0? can k be more than s? 

s.length ranges? can be 0? 

s[i] only uppercase? 

1 <= s.length <= 10^5
s consists of only uppercase English letters.
0 <= k <= s.length

examples
A,B,B,A,A,B,B k = 2 return 6 
A k=1 return 1


approaches: 
brute force: for each n  have 2 options. either use k and count is ++, or dont use and use current letter
time: 2^nums.length
space: depth - nums.length 






promise: max subsequence
me: either k-1 then 1 + promise() or just promise(k, lastChar)
basecase - numindex = length return 0

  /**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var characterReplacement = function(s, k) {
    return maxSubsequence(0, s,k)
};

const maxSubsequence = (strIndex, str, k) => {
    if(strIndex === str.length) return 0;

    const [maxOriginalChar, lastChar] = maxSubsequence(strIndex + 1, str, k) 
    if(lastChar === str[strIndex])maxOriginalChar++;

    const [maxSkipChar] = 1 + maxSubsequence(strIndex + 1, str, k-1);
    return Math.max(maxSkipChar, maxOriginalChar));
}


