Given an array of intervals intervals where intervals[i] = [starti, endi], return the minimum number of intervals you need to remove to make the rest of the intervals non-overlapping.

Note that intervals which only touch at a point are non-overlapping. For example, [1, 2] and [2, 3] are non-overlapping.


input - array of intervals
output- int min amount of removes to have non-overlapping intervals

constraints
can array be empty? intervals.length boundaries 



1 <= intervals.length <= 10^5
intervals[i].length == 2
-5 * 10^4 <= starti < endi <= 5 * 10^4

example
normal: [1,8], [2,5], [3,4] [4,7] ret 2 
tricky: 
edge:  [-3,-2] ret 0

approaches:
brute force: 
sort by start, have a new array that iterates and count how many each interval is overlapping with others. then remove from the most overlapping and check again each time till 0 overlaps and return the number that happened
time: n^2 - count overlapping * maxOverlaps(intervals.length)
space: n 

problem: recalculating many times overlappings

better: have a new array that iterates each element and adds himself to overlapping element ids. then each time take most overlappings item out and remove it from all others he overlapped. can do it in string and then search as O(1). it will be max n overlappings * n (each time remove from all overlapping)

[number: 1,8 overlappings: [2,5], [3,4] [4,7]], [[3,4] [4,7], [1,8]], [[2,5], [1,8]], [[2,5], [1,8]]
3                          3                      2                1


time: n^2
space: n

/**
 * @param {number[][]} intervals
 * @return {number}
 */
var eraseOverlapIntervals = function(intervals) {
    const sortedIntervals = [...intervals].sort(([firstStart, firstEnd],[secondStart, secondEnd]) => firstEnd-secondEnd);
    let prevEnd = -Infinity; 
    let removalsCount =0;

    for(const [start,end] of sortedIntervals){
       if(prevEnd > start){
         removalsCount++;
       }else{
          prevEnd = end;
        
       }
    }

    return removalsCount;
};

