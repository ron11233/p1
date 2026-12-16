You are given the head of a singly linked-list. The list can be represented as:

L0 → L1 → … → Ln - 1 → Ln
Reorder the list to be on the following form:

L0 → Ln → L1 → Ln - 1 → L2 → Ln - 2 → …
You may not modify the values in the list's nodes. Only nodes themselves may be changed.


input - head of linkedlist
output - reordered list lol
rule: first item then last then second first second last ... 

constraints 
can list be empty? 

The number of nodes in the list is in the range [1, 5 * 10^4].
1 <= Node.val <= 1000

example 1 -> 3 - > 4 -> 5 return 1 -> 5 -> 3 -> 4
tricky 1 -> 3 -> 3 return 1 ->3 -> 3
edge 1 return 1 | 1 -> 3 return 1 -> 3


approaches:

bruteforce - every time run to the tail put it after head then make head .next.next. 
time: n^2/2 = n^2
space: O(1)

problem - iterating same nodes many times

[1,3,4,5];
better:
put all items in an array for O(1) access then reorder them

time: O(n)
space: O(n)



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
    const listArray = createArrayFromList(head);

    for(let nodeIndex = 0; nodeIndex < listArray.length / 2; nodeIndex++){
        const lastNodeIndex = listArray.length - 1 - nodeIndex;

        const currentNode = listArray[nodeIndex]; 
        const lastNode = listArray[lastNodeIndex];
        const nextNode = currentNode.next;
        
        currentNode.next = lastNode;
        if(nextNode) lastNode.next = nextNode;
    }

    if(listArray.length%2 !== 0){
        //push listArray.length / 2 node to the end 
    }
};




