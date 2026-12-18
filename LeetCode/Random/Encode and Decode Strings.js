Encode and Decode Strings

Design an algorithm to encode a list of strings to a string. The encoded string is then sent over the network and is decoded back to the original list of strings.
Machine 1 (sender) has the function:
String encode(List<String> strs) {
    // ... your code
    return encoded_string;
}
Machine 2 (receiver) has the function:
List<String> decode(String encoded_string) {
    // ... your code
    return decoded_strs;
}
So Machine 1 does:
String encoded_string = encode(strs);
and Machine 2 does:
List<String> decoded_strs = decode(encoded_string);
decoded_strs in Machine 2 should be the same as the input strs in Machine 1.
Implement the encode and decode methods.



we get str array string in input and return str. we receive str in decode and return array of st 

constraints: 
what chars and special cases can be in those strings. what length of strs array can be and how many chars each str? can we have empty str[i]? 

0 <= strs.length < 100
0 <= strs[i].length < 200
strs[i] contains any possible characters out of 256 valid ASCII characters.
examples 
normal 
tricky 
edge [“”, “3”,”a#2s&*(” ] return - decoded then from decode to encode  [“”, “3”,”a#2s&*(” ] 

approaches: 

after long thinking i found some approach! 
i will add the length of the str before inserting it to the totalStr! 
time: encode- strs.length. decode-  str.length
space: encode- O(1). decode- O(str.length)






class Solution {
   /**
    * @param {string[]} strs
    * @return {string}
    */
   encode(strs) {
	let encodedStr = “”;
	for(str of strs){
		const strLength = str.length;
		encodedStr += `${strLength}${str}`;
     }
    return encodedStr
   }


   /**
    * @param {string} str
    * @returns {string[]}
    */
   decode(str) {
	let charIndex = 0; 
	const encodedStrs = [];
	while(charIndex < str.length){
		const strLength = str[charIndex];
		const currentStr = str.slice(charIndex, charIndex+strLength);
		encodedStrs.push(currentStr);
		charIndex+=strLength;	
     }
	return encodedStrs;
   }
}



