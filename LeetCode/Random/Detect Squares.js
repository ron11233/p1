You are given a stream of points on the X-Y plane. Design an algorithm that:

Adds new points from the stream into a data structure. Duplicate points are allowed and should be treated as different points.
Given a query point, counts the number of ways to choose three points from the data structure such that the three points and the query point form an axis-aligned square with positive area.
An axis-aligned square is a square whose edges are all the same length and are either parallel or perpendicular to the x-axis and y-axis.

Implement the DetectSquares class:

DetectSquares() Initializes the object with an empty data structure.
void add(int[] point) Adds a new point point = [x, y] to the data structure.
int count(int[] point) Counts the number of ways to form axis-aligned squares with point point = [x, y] as described above.



for count 
input- x,y point
output - num of forms from that point of squares
rules: need to care for duplicates too!

constraints 
can i have x,y max? 

  point.length == 2
0 <= x, y <= 1000
At most 3000 calls in total will be made to add and count.


approaches: 

bruteforce: save in 1000 2D array all points. every count build all boxes and fliter in the end only ones that included the counted point. 
  count:
time: 1000(all rows of point) * 4 (find all axis) = 4000 = O(n) 
space: O(n*m) x,y max


better: save points in map of y: {x: count}. map inside map. find by y and then have all x with occurances of point (due to duplication). 
every count, you traverse through all the x of that y. for each x, you take min x, send to a function that will find if there's a square. it will 
  also take only min occurance of all of the x it found to count duplicates. then we return all. 
  
count function- 
time: 1000(max columns) * 1000 (max points in that column)

space: O(2000) - 1000 x, 1000y. 




  
var DetectSquares = function() {
    this.points = new Map();
};

/** 
 * @param {number[]} point
 * @return {void}
 */
DetectSquares.prototype.add = function(point) {
    const [x,y] = point
    if(!this.points.has(y)) this.points.set(y, new Map());
    const currentY = this.points.get(y);

    if(!currentY.has(x)) currentY.set(x, 0);

    const currentX = currentY.get(x);
    currentY.set(x,currentX + 1);
};

/** 
 * @param {number[]} point
 * @return {number}
 */
DetectSquares.prototype.count = function(point) {
    const [x,y] = point;
    if(!this.points.has(y))return 0;

    let squaresCount = 0;
    const allY = this.points.get(y);

    for(const [currentX, occurances] of allY){
        if(currentX === x)continue;
        squaresCount += countSquares(point, currentX,occurances);
    }
    return squaresCount
};


const countSquares = (point, xToExplore,occurances) => {  //returns int
  
    const [x,y] = point;
    let minOccurances = occurances;

    let distanceFromOrigin = x-xToXplore; 
    const top = y+distanceFromOrigin; 
    const bottom = 
    //check up 

    if(this.points.has(top) &&this.points.get(top).has(x)){
        //check right
        if(this.points.get())

        //check left
    }
    
      
}

/** 
 * Your DetectSquares object will be instantiated and called as such:
 * var obj = new DetectSquares()
 * obj.add(point)
 * var param_2 = obj.count(point)
 */
