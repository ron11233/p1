Write an algorithm to determine if a number n is happy.

A happy number is a number defined by the following process:

Starting with any positive integer, replace the number by the sum of the squares of its digits.
Repeat the process until the number equals 1 (where it will stay), or it loops endlessly in a cycle which does not include 1.
Those numbers for which this process ends in 1 are happy.
Return true if n is a happy number, and false if not.



input - int num
output- boolean


constraints
n range. can be 0? 


1 <= n <= 2^31 - 1


examples 
  
normal- 12 - 1^2 + 2^2 = 5^2 = 25 = 29 = 89 = 145= 1 + 16 + 25 = 42 = 16+4 = 20 = 4 = 16 = 25  return false. 
tricky 19 = 82 = 68 = 100 = 1= 1 return true.
edge 1 return true 

approaches:
my assumption now there will always be cycle and nums won't keep increaasing in a non happy number. if thats true - just keep
each result u get and keep recalc till hit a number u already visited - cycle and return false. if reached 1 return true 
81 + 81 + 81 + 81 + 81 + 81  162+162 = 324 = 9 + 4 + 16 = 29 = 4 + 81 = 85 = 25 + 64 = 89

time:  idk how much iterations it get to take to get back to loop 
space: O(those iterations)

problem - recalc every time all over

i can make a trade off - of calc onces all nums and then get answer in O(1) 
it will run O(2^31-1 - n range) exactly once each. 
how - we will start with loop from 1 till 2^31. if already visited continue. we will have currentvisitedarray and total visit. on current visit - we keep all current, then if we see false / true we update those nums in map / set of true and set of false. 
  then can reach in O(1)


  /**
 * @param {number} n
 * @return {boolean}
 */
var isHappy = function(n) {
    const seen = new Set(); 
    let sum = n; 
  
    while(!seen.has(sum)){
        if(sum === 1) return true;
        seen.add(sum);
        sum = calcNextSum(sum);
    }
  
  return false;
};


const calcNextSum = (sum) => {
    const numDigits = [];
    let num = sum;
    
    while(num !== 0){
        const digit = num % 10; 
        num = Math.floor(num / 10);
        numDigits.push(digit);
    }

    return numDigits.reduce((sum, digit) => sum + Math.pow(digit, 2),0);
}
