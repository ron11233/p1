You are given a string s and an integer k. You can choose any character of the string and change it to any other uppercase English character. You can perform this operation at most k times.

Return the length of the longest substring containing the same letter you can get after performing the above operations.


input - string s int k
output- int longest substring containing same letter with k operations


constraints
s length? s chars? can length be 0 / 1? 
k range? can be 0? can be 1? can be k>s? 


1 <= s.length <= 10^5
s consists of only uppercase English letters.
0 <= k <= s.length

  
example
normal - acbbacc k=3 return 6
tricky - dafg k = 4 return 4  | addax k=0 return 2 
edge - x k = 0 return 1 


approaches: 
brute force: start window of k length. then extend 1 and check if most significant length - mostSignifitcantnum <=k 
time: n - iterate each * n^2 - one for find min and one for iterate all others
space: o(n)

problem- iterating each slot too many times

better: iterate in a sliding window instead going back every time. add chars as long as most significant length - mostSignifitcantnum <=k till the end. if most significant length - mostSignifitcantnum <=k drop leftmost char

time: n*n - iterate each slot once, can have maxcharOccurance by bucket, each iteration have a slice (takes n)
space: O(1) - only using bucket for counting chars









const FIRST_CHAR_CODE = charCodeAt(a)
  /**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var characterReplacement = function(s, k) {
    let longestCharCount = 0;
    const charCountBucket = new Array(26).fill(0);
    let leftIndex = 0;
  
    for(let charIndex = 0; charIndex < s.length; charIndex++ ){
        const char = s[charIndex]; 
        charCountBucket[charCodeAt(char) - FIRST_CHAR_CODE]++;
        
        const maxCharCount = findMaxCharCount(charCountBucket);
      
        let currentStrLength = charIndex - leftIndex;
        if(currentStrLength - maxCharCount <= k){
            longestCharCount = Math.max(longestCharCount, currentStrLength);
        }else{
            leftIndex++;
        }
    }



    return  longestCharCount; 
};


const findMaxCharCount = (charCountBucket) => { // returns int 
    let maxChar = 0;
    for(let charIndex = 0; charIndex < 26; charIndex++){
      maxChar = Math.max(maxChar, charCountBucket[charIndex];
    }
  return maxChar;
}

