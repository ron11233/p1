Given an array of integers temperatures represents the daily temperatures, return an array answer such that answer[i] is the number of days you have to wait after the ith day to get a warmer temperature. If there is no future day for which this is possible, keep answer[i] == 0 instead.



input-  int array temp
output - int array answer
rule: answer[i] is days from temp[i] to warmer day 

constraints 
temp[i] can be negetive? range? 
  temp.length can be 0? length? 

  1 <= temperatures.length <= 10^5
30 <= temperatures[i] <= 100

examples

normal 99, 30, 29, 100 res 3, 2, 1, 0

tricky 33, 33, 33  res- 0 0 0  | 33,32,31 - res 0 0 0 
edge 1 res 0

approaches: 
brute force: every temp - go through potentionally all other temps check when greater. 
  time: n^2 
space: O(1)

problem: revisiting all temp[i] many times

better:










const BUCKET_OFFSET = 30;
  /**
 * @param {number[]} temperatures
 * @return {number[]}
 */
var dailyTemperatures = function(temperatures) {
    const bucketsOfTemps = createTempBuckets(temperatures);
    const nextWarmerDay = [];

    for(let tempIndex = 0; tempIndex<temperatures.length; tempIndex++ ){
        const temp = temperatures[tempIndex];
        nextWarmerDay[tempIndex] = findNextWarmerDay(bucketsOfTemps, tempIndex, temp);
        
    }
  return nextWarmerDay;
};


const findNextWarmerDay = (bucketsOfTemps, tempIndex, currentTemp) => { // returns int index of next warmer day | 0 if not exists
    
    let closestWarmerDay = Infinity;
    for(let warmerTemp = currentTemp + 1; warmerTemp <= 100; warmerTemp++){
        const currentTempIndexes = bucketsOfTemps[BUCKET_OFFSET+warmerTemp];
        const nextWarmerDayIndex = findNextIndex(currentTempIndexes, tempIndex);
          
        Math.min(nextWarmerDayIndex, closestWarmerDay);
    }

  return closestWarmerDay;
}


const findNextIndex = (currentTempIndexes, tempIndex)  => { // returns int
    let left = 0; 
    let right = currentTempIndexes.length; 
    let minGreaterIndex = Infinity
      
    while (left < right){
        const mid = Math.floor((left + right)/2);

        if(currentTempIndexes[mid] <= tempIndex){
          left = mid + 1;
        }else{
            minGreaterIndex = Math.min(minGreaterIndex,currentTempIndexes[mid]);
            right = mid;
        }
    }
  return minGreaterIndex
}

const createTempBuckets = (temperatures) => {  //array from 0 to 70 

    
    const tempBuckets = new Array(71).fill([]);

    for(let tempIndex = 0; tempIndex < temperatures.length; tempIndex++){
        const temprature = temperatures[tempIndex];
        const matchingBucket = tempBuckets[temprature + BUCKET_OFFSET];
        matchingBucket.push(tempIndex);
    }
    return tempBuckets;
}
