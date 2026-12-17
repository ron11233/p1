Design a time-based key-value data structure that can store multiple values for the same key at different time stamps and retrieve the key's value at a certain timestamp.

Implement the TimeMap class:

TimeMap() Initializes the object of the data structure.
void set(String key, String value, int timestamp) Stores the key key with the value value at the given time timestamp.
String get(String key, int timestamp) Returns a value such that set was called previously, with timestamp_prev <= timestamp. If there are multiple such values, it returns the value associated with the largest timestamp_prev. If there are no values, it returns "".









/*
cache: key1: [{value: 3, timestamp: 2}];
*/


  
var TimeMap = function() {
    this.cache = new Map(); 
};

/** 
 * @param {string} key 
 * @param {string} value 
 * @param {number} timestamp
 * @return {void}
 */
TimeMap.prototype.set = function(key, value, timestamp) {
    if(!this.cache.has(key))this.cache.set(key, []);

    this.cache.get(key).push({value, timestamp});
};

/** 
 * @param {string} key 
 * @param {number} timestamp
 * @return {string}
 */
TimeMap.prototype.get = function(key, timestamp) {
    if(!this.cache.has(key))return "";
    const keyValues = this.cache.get(key);
    let left=0;
    let right = keyValues.length - 1;
    let mostUpdatedValue = "";

    while(left<=right){
        const mid = Math.floor((left+right) / 2);
        const midTimestamp= keyValues[mid].timestamp;

        if(midTimestamp <= timestamp){
            mostUpdatedValue = keyValues[mid].value;
            left = mid +1;
        }else{
            right = mid-1;
        }
    }
    return mostUpdatedValue;
    
};

/** 
 * Your TimeMap object will be instantiated and called as such:
 * var obj = new TimeMap()
 * obj.set(key,value,timestamp)
 * var param_2 = obj.get(key,timestamp)
 */
