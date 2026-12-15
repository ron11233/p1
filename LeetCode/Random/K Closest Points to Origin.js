Given an array of points where points[i] = [xi, yi] represents a point on the X-Y plane and an integer k, return the k closest points to the origin (0, 0).

The distance between two points on the X-Y plane is the Euclidean distance (i.e., √(x1 - x2)2 + (y1 - y2)2).

You may return the answer in any order. The answer is guaranteed to be unique (except for the order that it is in).



input array of points [int x,int y], int k
output- k closest elements to origin (0,0)
rule: distance is sqrt((x1-x2)^2 + (y1-y2)^2)

constraints 
if k > points return all points?
can points be empty? 
points[i] range and values range
can i have duplicates points in the array? 

1 <= k <= points.length <= 10^4
-10^4 <= xi, yi <= 10^4




examples
normal [[3,2], [4,5]] k=1 ret 3,2
tricky [[3,2][2,1]] k = 2 ret both
edge  [[3,2]] k=1 return [[3,2]]


approaches: 
put all distances in an array of [distance: [x,y]]. then sort by distance and slice

time: n - put in array + nlogn - sort + n - slice. 
space: n

problem: sorting is done on n instead of only k we need. 

better: have a minHeap length k + 1. calc distance, and add [distance, [x,y]] to minHeap sorts by distance. when reaches over k, dequeue. at the end move from heap to array and return

time: n*logk (all points in minheap) + klogk (heap to array)
space: k








  /**
 * @param {number[][]} points
 * @param {number} k
 * @return {number[][]}
 */
var kClosest = function(points, k) {
    const closestPoints = new MaxPriorityQueue(([distance, pointIndices]) => distance);

    addPointsToHeap(points, k, closestPoints);
    return heapToArray(closestPoints);
    
};

const addPointsToHeap = (points, k, closestPoints) => {
    for(const [x,y] of points){
        const distance = Math.sqrt(Math.pow((x),2) + Math.pow((y),2), 2);

        closestPoints.enqueue([distance, [x,y]]);
        if(closestPoints.size() > k) closestPoints.dequeue()
    }
}

const heapToArray = (closestPoints) => {
    const closestPointsArray = [];
  
    while(!closestPoints.isEmpty()){
        const [distance, [x,y]] = closestPoints.dequeue();
        closestPointsArray.push([x,y]);
    }
  return closestPointsArray;
}

