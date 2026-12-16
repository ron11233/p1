There are n cars at given miles away from the starting mile 0, traveling to reach the mile target.

You are given two integer arrays position and speed, both of length n, where position[i] is the starting mile of the ith car and speed[i] is the speed of the ith car in miles per hour.

A car cannot pass another car, but it can catch up and then travel next to it at the speed of the slower car.

A car fleet is a single car or a group of cars driving next to each other. The speed of the car fleet is the minimum speed of any car in the fleet.

If a car catches up to a car fleet at the mile target, it will still be considered as part of the car fleet.

Return the number of car fleets that will arrive at the destination.


int - target int num, array of ints position, speed
output- int num of car fleets 
rule: car fleet will be at the speed of the minimum car 

constraints 
target can be 0? can be negetive? 
position[i] can be > target? 
speed can be 0? negetive? 

n == position.length == speed.length
1 <= n <= 10^5
0 < target <= 10^6
0 <= position[i] < target
All the values of position are unique.
0 < speed[i] <= 10^6

example
normal:  t= 10 posit[1,4,9] speed[3,2,1] return 2.  | t=10 posit[1,2,4] speed[3,1,1] return 2
tricky: t=4 posi[1,2,3]speed[3,2,1] return 1;
edge: t=1 posi[0] speed[1] return 1 



min 3 min speed 1
approaches:
brute force: have new sorted array by position [{position, speed},] iterate through each car. on each car- each time +1 lets call it? speed += position. then iterate all other cars to see if u crossed someone. 
  if crossed - take min position and speed, and add the car to set (this is current fleet). when arrived target add fleetcount. then continue next car. skip whats on set(already passed). 

  time:nlogn + n*n*t/lowerestSpeed 
  space: O(n)

problem - iterating so many times each car calc 

better: have same sorted array. iterate each step. check if next step is lower or equal currentstep. if it is- they are fleet! we can merge those. how would we merge? perhapes we can take min of both and change in the sorted array their position and speed to be equal.
every merge, we add to mergeCount. result is n-mergeCount. 

time: nlogn + t/lowestSpeed(time to get to destination of slowestcar) * n
space: o(n)



  /**
 * @param {number} target
 * @param {number[]} position
 * @param {number[]} speed
 * @return {number}
 */
var carFleet = function(target, position, speed) {
    const carsCount = positions.length
    const sortedCars = sortCars(position, speed); // returns array of {position, speed}
    let mergeCount = 0;
    const reachedDestination = new Set();
    let time = 1;

  while(reachedDestination.size !== carsCount){
      for(let carIndex = 0; carIndex < carsCount; carIndex++){
          if(reachedDestination.has(carIndex))continue;
          const currentCar = sortedCars[carIndex];
          const nextCar = carIndex !== carsCount-1 ? sortedCars[carIndex + 1] : {speed: 0, position: 0}

          const currentCarPosition = (time *currentCar.speed) + currentCar.position;
          const nextCarPosition = (time *nextCar.speed) + nextCar.position;

          if(currentCarPosition === nextCarPosition){
              mergeCount++;
              const fleetSpeed = Math.min(currentCarPosition.speed, nextCarPosition.speed);
              const fleetPosition = Math.min(currentCarPosition, nextCarPosition);

              currentCar.speed = fleetSpeed;
              currentCar.position = fleetPosition;
              nextCar.speed = fleetSpeed;
              nextCar.position = fleetPosition;
          }

          if(currentCarPosition >= target){
            reachedDestination.add(carIndex)
          }
          
      }
      time++;
  }
    


  
    return positions.length - mergeCount;
};





