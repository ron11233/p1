Design a stack that supports push, pop, top, and retrieving the minimum element in constant time.

Implement the MinStack class:

MinStack() initializes the stack object.
void push(int value) pushes the element value onto the stack.
void pop() removes the element on the top of the stack.
int top() gets the top element of the stack.
int getMin() retrieves the minimum element in the stack.
You must implement a solution with O(1) time complexity for each function.


seems like the challenge here is O(1) on getMin(). on brute force i'd do O(n) to scan the entire stack. now i need to think of a data structure that will allow me 
to get minimum in O(1)

lets see constraints maybe the trick is there:

-2^31 <= val <= 2^31 - 1
Methods pop, top and getMin operations will always be called on non-empty stacks.
At most 3 * 10^4 calls will be made to push, pop, top, and getMin.

example push(4) push(5) push(2) push(4) pop() getMin() return - 2

seems like each time i need to remember current min and thats enough. so ill add to stack an object of {value: actualValue, min: } the min will be either prev element or him. can't be after. that keeps min even with pops
  






  
var MinStack = function() {
    this.minStack = [];
};

/** 
 * @param {number} value
 * @return {void}
 */
MinStack.prototype.push = function(value) {
    const minStack = this.minStack
    const min = minStack.length > 0 ? Math.min(this.minStack[this.minStack.length-1].min,value) : value; 
    minStack.push({value,min });
};

/**
 * @return {void}
 */
MinStack.prototype.pop = function() {
    this.minStack.pop();
};

/**
 * @return {number}
 */
MinStack.prototype.top = function() {
    return this.minStack[this.minStack.length-1].value;
};

/**
 * @return {number}
 */
MinStack.prototype.getMin = function() {
    return this.minStack[this.minStack.length-1].min;
};

/** 
 * Your MinStack object will be instantiated and called as such:
 * var obj = new MinStack()
 * obj.push(value)
 * obj.pop()
 * var param_3 = obj.top()
 * var param_4 = obj.getMin()
 */
