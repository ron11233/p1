

You have a lock in front of you with 4 circular wheels. Each wheel has 10 slots: '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'. The wheels can rotate freely and wrap around: for example we can turn '9' to be '0', or '0' to be '9'. Each move consists of turning one wheel one slot.

The lock initially starts at '0000', a string representing the state of the 4 wheels.

You are given a list of deadends dead ends, meaning if the lock displays any of these codes, the wheels of the lock will stop turning and you will be unable to open it.

Given a target representing the value of the wheels that will unlock the lock, return the minimum total number of turns required to open the lock, or -1 if it is impossible.



input - array of str, str target
output- int num
rule: minimum turns to open  the lock without hitting any deadend 

constraints 
deadends.length. is atleast 1 solution guranteed? 

1 <= deadends.length <= 500
deadends[i].length == 4
target.length == 4
target will not be in the list deadends.
target and deadends[i] consist of digits only.

oh now i see it says -1 if impossible, good.



example
normal deadlock- [“0100”, 0201]  t-“0302” return 5
tricky deadends 0000 t- 0001 return -1 | deadend 0101, 0100, 0001 t- 0201 return -1
edge deadends[“0000”] t- 0101 return -1 | deadend 0001 t- 0000 return 0

approaches: 
brute force - generate all combinations to reach t. prone in deadlock. how to generate - each iteration - run with for on all numbers, and try to add 1 each time to each in a recursion. 
time: 4^9
space: O(9) depth = O(1)

problem- iterating many unnecessary combinations that could’ve been proned beforehand 

better:  its quite hard for me to think of it. im trying to think of patterns to solve this. i tried to think wether it might be better to start from target to try reach 0000. didnt find anything special. for now i thought of just 
going with for loop over all 4 wheels. if any is lower try in a recursion to increment it. if reach deadlock return -1. then it will go to the next 3,4. but it feels just like smart proning but not the optimal solution. 








  /**
 * @param {string[]} deadends
 * @param {string} target
 * @return {number}
 */
var openLock = function(deadends, target) {
    
};

