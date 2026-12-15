Given the root of a binary tree, imagine yourself standing on the right side of it, return the values of the nodes you can see ordered from top to bottom.



input - binary tree
output - values array
rule: only rightside at every level

constraints: 
can tree 0 nodes? 


The number of nodes in the tree is in the range [0, 100].
-100 <= Node.val <= 100



example

          1
      3    
  4          3
    1     2     
  3    
res- 1, 3, 3, 2, 3 

tricky:
edge: empty tree- return [];


approaches: 
brute force: every time go to each level and take rightmost
time:
space: 

better: run as bfs level by level, each level add to results array the first node (push to queue from rightmost). 
  
time: 
space: 

  walkthrough: 

create rightSideValues array
create toExplore queue
add right then left 

then run on a while queue is not empty
and then in for the length of current queue size (level)
first node of for pushed to rightSideValues
add always right child to queue before left




  /**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {number[]}
 */
var rightSideView = function(root) {
  if(!root) return [];
  
  const rightSideValues = [];
  const nodesToExplore = new Queue([root]);

  while(!nodesToExplore.isEmpty()){
      const currentLevelSize = nodesToExplore.size();

      for(let queueIndex = 0; queueIndex < currentLevelSize; queueIndex++){
          const currentNode = nodesToExplore.dequeue();
          if(queueIndex === 0)rightSideValues.push(currentNode.val);
          currentNode.right && nodesToExplore.enqueue(currentNode.right);
          currentNode.left && nodesToExplore.enqueue(currentNode.left);
      }

    
  }
  
  


  return rightSideValues;
    
};
