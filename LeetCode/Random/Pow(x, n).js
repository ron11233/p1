Implement pow(x, n), which calculates x raised to the power n (i.e., xn).

input- int x int n 
output- x^n

constraints
ranges of x, n. 
  can x/n be float, negetive, 0, 1? 

  -100.0 < x < 100.0
-2^31 <= n <= 2^31-1
n is an integer.
Either x is not zero or n > 0.
-10^4 <= xn <= 10^4
  

//treat special 0 / 1 on both x,n special math cases. 


//negative n makes 1/x^n - negative x - if n is even its positive res if odd n its negative. 

examples 
normal - x-5 n-3 = 125 | x= -5, n= -3 = 1/-125  



tricky x = 1/5  n = 1/4 = y^4 = x


edge 0^0, 0^1, 1^0, 4^1, 1^5


approaches: 
go with special cases. 
first check if either x / n = 0,1 - and treat them. 
second - check if x is negative. if it is check if n is odd or even and save if res is negative or positive. then check if n is negative. if it is result is 1 / result. 
then check if n is < 1 which means its a fraction in the pow. it makes sqrt instead of pow. 





  /**
 * @param {number} x
 * @param {number} n
 * @return {number}
 */
var myPow = function(x, n) {
    const pow = _pow(x,Math.abs(n))
    return n < 0 ? 1/pow : pow
   
};

const _pow = (x, n) => {
  if(n <= 2){
    if(n===2){
        return x*x;
    }else if(n === 1){
        return x; 
    }else if(n===0){
        return 1; 
    }
  }
  
  let isNumEven = n%2 === 0

  if(isNumEven){
    const pow = _pow(x,n/2)
    return pow * pow
  }else{
    return x * _pow(x,n-1);
  }
  
}

