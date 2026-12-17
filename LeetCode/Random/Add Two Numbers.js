You are given two non-empty linked lists representing two non-negative integers. The digits are stored in reverse order, and each of their nodes contains a single digit. Add the two numbers and return the sum as a linked list.

You may assume the two numbers do not contain any leading zero, except the number 0 itself.

input - two ll
output linkedlist
rule: both input ll  are reverse. add them and return reversed ll with the sum

constraints 
can any ll be empty? node.length = 0? can length of l1 and l2 be unequal? 

value range? can be 0? can be negative? can be over 9? 

  The number of nodes in each linked list is in the range [1, 100].
0 <= Node.val <= 9
It is guaranteed that the list represents a number that does not have leading zeros.

example 

normal: l1- 3408 l2- 689 res- 9209
tricky: l1- 9,9,9 l2- 99 result- 8901
edge: l1- 00 l2- 0 res- 0



approaches: 
brute force: take both lists current node. -> add them. %10 goes to next, /10 to current. 
time: l1.length+l2.length
space: O(l1+l2)

  /**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} l1
 * @param {ListNode} l2
 * @return {ListNode}
 */
var addTwoNumbers = function(l1, l2) {
    const sumListHead = new ListNode("dummy");
    let sumListPointer = sumListHead;
    let extra = 0;

    while(l1 || l2 || extra !== 0){
        const l1Value = l1 ? l1.val : 0;
        const l2Value = l2 ?l2.val  : 0;

        let currentSum = l1Value + l2Value + extra; 
        extra = Math.floor(currentSum / 10);
        let currentActualSum = currentSum % 10;

        sumListPointer.next = new ListNode(currentActualSum);
        sumListPointer = sumListPointer.next

        if(l1) l1 = l1.next;
        if(l2) l2 = l2.next;
    }

    return sumListHead.next;
};
