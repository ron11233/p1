You are given an array of strings tokens that represents an arithmetic expression in a Reverse Polish Notation.

Evaluate the expression. Return an integer that represents the value of the expression.

Note that:

The valid operators are '+', '-', '*', and '/'.
Each operand may be an integer or another expression.
The division between two integers always truncates toward zero.
There will not be any division by zero.
The input represents a valid arithmetic expression in a reverse polish notation.
The answer and all the intermediate calculations can be represented in a 32-bit integer.







  input - array of strings
  output - int result
rule: calc by reverse polish notation

constraints
can tokens array be empty? 
can values be negetive / 0? 

only +-*/ or num? what if its illegal expression? 

  1 <= tokens.length <= 10^4
tokens[i] is either an operator: "+", "-", "*", or "/", or an integer in the range [-200, 200].

examples 
normal - 4,5,3,+,*,3,+ result = 35
tricky- -4, -200, + result -204 | 0, 0, * result = 0
edge - -4 return -4 


approaches: 
brute force - every time find operator - then look 2 values before it calc them and slice the array from those 3 chars, keeping the sumResult. 
time - operatorsCount * O(n)
space - O(1)

problem - reiterating the array and visiting same cells. 
  
better: use stack which will order it perfectly for us to access last 2 elemes

if num push to stack. when reaches operator - pop 2 elements, do the math and push the reuslt. in the end pop last item and return 

  /**
 * @param {string[]} tokens
 * @return {number}
 */
var evalRPN = function(tokens) {
    const calculateSum = [];

    for(const token of tokens){
        if(!isOperator(token)){
            calculateSum.push(Number(token));
        }else{
            const firstNum = calculateSum.pop();
            const secondNum = calculateSum.pop(); 
            const result = calculateByOperator(firstNum, secondNum, token);
            calculateSum.push(result);
        }
    }
  return calculateSum.pop();
};

const isOperator = (token) => {
    return token === "+" || token === "-" || token === "*" || token === "/";
}

const calculateByOperator = (firstNum, secondNum, token) => {
    if(token === "+")return  secondNum + firstNum ;
    if(token === "-")return secondNum - firstNum 
    if(token === "*")return  secondNum * firstNum;
    if(token === "/")return Math.trunc(secondNum / firstNum)
}

