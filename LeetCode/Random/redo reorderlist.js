You are given the head of a singly linked-list. The list can be represented as:

L0 → L1 → … → Ln - 1 → Ln
Reorder the list to be on the following form:

L0 → Ln → L1 → Ln - 1 → L2 → Ln - 2 → …
You may not modify the values in the list's nodes. Only nodes themselves may be changed.


input - list head
output - list head 
rule: slots are first - last second secondlast  - inplace 



constraints
nodes.length? 
  The number of nodes in the list is in the range [1, 5 * 104].
1 <= Node.val <= 1000


example 1,4 , 8, 9 =  1 - 9 - 4 - 8 

tricky 5, 4 return 5,4 
edge 5 return 5 


approaches: 
brute force - every time run to the last node, and point it at next node. 
time: n^2. every node i run to the last one. 
space: O(1) - its all inplace

problem - reiterating same nodes

better: i can put all nodes in an array, then make the adjustments needed. 
  its O(n) time o(n) space - trade off of storage and time complexity 


optimized: 
use fast slow pointer to find the middle first. then - reverse the entire second part of the list - and then i can comfortably merge it in the order wanted
time: O(n - find middle + O(n) - reverse second list + O(n) - merge ); =  o(n)
space: O(1) 




/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @return {void} Do not return anything, modify head in-place instead.
 */
var reorderList = function(head) {
    if(!head.next || !head.next.next) return head; 
  
    const middleNode = findMiddleNode(head); 
    reverseList(middleNode);
    mergeLists(head, middleNode); 
};


const findMiddleNode = (head) => { // returns Node
    let fast = head.next;
    let slow = head; 

    while(fast && fast.next){
        slow = slow.next; 
        fast = fast.next.next; 
    }
    
    return slow; 
}

const reverseList = (middleNode) => { //returns void 
    let head = middleNode; 
    let next = head.next
    let secondNext = next.next;
  
    head.next = null;
  
    while(next){
        next.next = head; 
        head= next;
        next = secondNext;
        secondNext= next.next
    }
    
}

const mergeLists = (head, middleNode) => {  //returns void 
    let firstNext = head.next;
    let secondNext = middleNode.next; 
  
    while(head && middleNode){
        head.next = middleNode; 
        head = head.next; 
        head.next = firstNext; 
        firstNext = firstNext.next; 
        middleNode = secondNext; 
        secondNext = secondNext.next; 
    }
}
