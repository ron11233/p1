There are a total of numCourses courses you have to take, labeled from 0 to numCourses - 1. You are given an array prerequisites where prerequisites[i] = [ai, bi] indicates that you must take course ai first if you want to take course bi.

For example, the pair [0, 1] indicates that you have to take course 0 before you can take course 1.
Prerequisites can also be indirect. If course a is a prerequisite of course b, and course b is a prerequisite of course c, then course a is a prerequisite of course c.

You are also given an array queries where queries[j] = [uj, vj]. For the jth query, you should answer whether course uj is a prerequisite of course vj or not.

Return a boolean array answer, where answer[j] is the answer to the jth query.


input - int numCourses, array of [int, int], another [int, int]
output- array of booleans
rule: each answer[j] answers is query[j] first slot is pre of second 

constraints 
numCourses max? can be 0 ? can be 1? 
prequisitions, queires must be within 0 - numcourses -1? what lengths limits? 

  2 <= numCourses <= 100
0 <= prerequisites.length <= (numCourses * (numCourses - 1) / 2)
prerequisites[i].length == 2
0 <= ai, bi <= numCourses - 1
ai != bi
All the pairs [ai, bi] are unique.
The prerequisites graph has no cycles.
1 <= queries.length <= 104
0 <= ui, vi <= numCourses - 1
ui != vi

example 4, pre- [0,2], [0,1] queries-  [0,2][2,3] return [true, false]
tricky: 
edge: 2 pre - [] query [0,1] return [false]


approaches: 
brute force- first build adjancy map list. prequisition -> unlocked courses. then for each query, start from pre course traverse and see if u reached course 
time: O(pre.length) - build map + queries.length * pre.length  
space: O(pre.length)

problem - re traversing many times 

better: since numcourses is very limited in its num, i want to precalculate all paths once with then O(1) check the dependencies. 
to have the situation where i have a Map with course -> new Set(preq) - it will contain ALL preq not only direct. 
  
time: O(pre.length) - build course -> preq(direct) map + courses * courses (build course -> dependencies(indirect)) + queries.length(build results)
space: O(pre.length);


  

  /**
 * @param {number} numCourses
 * @param {number[][]} prerequisites
 * @param {number[][]} queries
 * @return {boolean[]}
 */

var checkIfPrerequisite = function(numCourses, prerequisites, queries) {
    const courseToPre = buildCourseToPreMap(prerequisites);

    const courseToAllPre = buildCourseToAllPre(courseToPre);
    return fillQueriesResults(courseToAllPre, queries);
};

const buildCourseToPreMap = (prerequisites) => {  // returns maps -> [int] 
    const courseToPre = new Map();
      
    for(const [pre, course] of prerequisites){
      if(!courseToPre.has(course))courseToPre.set(course, []);
      courseToPre.get(course).push(pre);
    }
  return courseToPre;
}


const buildCourseToAllPre = (courseToPre) => { // returns 1 map -> set 
    const courseToAllPre = new Map(); 
  
    for(const [course, preCourses] of courseToPre){
      const coursePres = new Set();
       courseToAllPre.set(course, coursePres);
        
        for(const pre of preCourses){
            coursePres.add(pre);
            explorePre(courseToPre, coursePres, pre);
        }
    }
  
    return courseToAllPre;
}

const explorePre = (courseToPre, coursePres, course) => {
    const coursePre = courseToPre.has(course) ? courseToPre.get(course) : [];
    for(const pre of coursePre){
        if(!coursePres.has(pre)){
            coursePres.add(pre);
          explorePre(courseToPre, coursePres, pre)
        }
    }
}

const fillQueriesResults = (courseToAllPre, queries) => { // returns array of bool
    return queries.map(([pre, course]) => courseToAllPre.has(course) && courseToAllPre.get(course).has(pre));
} 
