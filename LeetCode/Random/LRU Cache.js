Design a data structure that follows the constraints of a Least Recently Used (LRU) cache.

Implement the LRUCache class:

LRUCache(int capacity) Initialize the LRU cache with positive size capacity.
int get(int key) Return the value of the key if the key exists, otherwise return -1.
void put(int key, int value) Update the value of the key if the key exists. Otherwise, add the key-value pair to the cache. If the number of keys exceeds the capacity from this operation, evict the least recently used key.
The functions get and put must each run in O(1) average time complexity.



var DoubleLinkedList = function() {
    this.value;
    this.next;
    this.prev;
    this.key;
};






/**
 * @param {number} capacity
 */
var LRUCache = function(capacity) {
    this.cacheMap = new Map();
    this.capacity = capacity;
    
    const head = new DoubleLinkedList();
    head.value = "dummy";
    const tail = new DoubleLinkedList();
    tail.value = "dummy";
    
    head.prev = tail;
    tail.next = head;

    this.head = head;
    this.tail = tail; 
};

/** 
 * @param {number} key
 * @return {number}
 */
LRUCache.prototype.get = function(key) {
    if(!this.cacheMap.has(key)) return -1;

    const node = this.cacheMap.get(key);
    this._removeNode(node);
    this._pushNode(node);
    return node.value;
        
};

LRUCache.prototype._removeNode = function(node){
    const prev = node.prev;
    const next = node.next;

    prev.next = next;
    next.prev = prev;
}

LRUCache.prototype._pushNode = function(node){
    const head = this.head;
    const firstNode = this.head.prev;
    firstNode.next = node; 
    node.next = head;
    node.prev = firstNode;
    head.prev = node;
}

/** 
 * @param {number} key 
 * @param {number} value
 * @return {void}
 */
LRUCache.prototype.put = function(key, value) {
    if(this.cacheMap.has(key)){
       const node = this.cacheMap.get(key);
       node.value = value;
       this._removeNode(node);
       this._pushNode(node);
    }else{
        if(this.capacity === this.cacheMap.size){
        const lastNode = this.tail.next;
        const secondLastNode = lastNode.next;
        this.tail.next = secondLastNode;
        this._removeNode(lastNode);
        this.cacheMap.delete(lastNode.key)
        }
            
       const newNode = new DoubleLinkedList();
       this.cacheMap.set(key, newNode);
        
       newNode.value = value
       newNode.key = key
       this._pushNode(newNode);
    }

    

    
};

/** 
 * Your LRUCache object will be instantiated and called as such:
 * var obj = new LRUCache(capacity)
 * var param_1 = obj.get(key)
 * obj.put(key,value)
 */
/** 
 * Your LRUCache object will be instantiated and called as such:
 * var obj = new LRUCache(capacity)
 * var param_1 = obj.get(key)
 * obj.put(key,value)
 */




