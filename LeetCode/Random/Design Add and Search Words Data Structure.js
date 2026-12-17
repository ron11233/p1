Design a data structure that supports adding new words and finding if a string matches any previously added string.

Implement the WordDictionary class:

WordDictionary() Initializes the object.
void addWord(word) Adds word to the data structure, it can be matched later.
bool search(word) Returns true if there is any string in the data structure that matches word or false otherwise. word may contain dots '.' where dots can be matched with any letter.


functionality - can add word and then can search for it. 

constraints: 
wordlength? word chars? match need to exact? case sensitive? 
1 <= word.length <= 25
word in addWord consists of lowercase English letters.
word in search consist of '.' or lowercase English letters.
There will be at most 2 dots in word for search queries.
At most 104 calls will be made to addWord and search.


  approaches:
brute force- add words to map, and every search iterate all of them. if theres a . just make that as a match for that char and go with 2 pointers check they exactly same at each char besides that. 
  time: addword- O(1). searchWord- O(words.length * chars.length)
space: O(words.length * chars.length) for map

problem - traversing the entire map for every search. 

better: need to find a way to search and fine match even if there is . they mention there are only max 2 dots which feels like a clue. i can trade of storage- and for every addword add also all combinations with . on them. either using 1 dot or 2 dots. then search will be O(1) - but addWord will be word.length (max25) - 1 dot + word.length^2 (2 dots all combs). 
  
optimal: store words in set. if there are dots - simulate each letter for each dot and check for matches 
time: for addWord - O(1), for search: max(2dots) - 26^2 for each search
space: O(n)
  
var WordDictionary = function() {
    this.wordDictionary = new Set();
};

/** 
 * @param {string} word
 * @return {void}
 */
WordDictionary.prototype.addWord = function(word) {
    this.wordDictionary.add(word);
};

/** 
 * @param {string} word
 * @return {boolean}
 */
WordDictionary.prototype.search = function(word) {
    if(this.wordDictionary.has(word))return true;

    if(!word.includes('.'))return false;

    var dotIndexes = [];
    for(var i=0; i<word.length;i++) {
        if (word[i] === ".") dotIndexes.push(i);
    }

    if(dotIndexes.length === 2){
        for(let letter = 0; letter <=26; letter++){
            for(let letter2 = 0; letter2 <= 26; letter2++){
                const firstLetter= String.fromCharCode(97 + letter);
                const secondLetter= String.fromCharCode(97 + letter2);
              
                const simulatedStr = word.substring(0, dotIndexes[0]) + firstLetter + word.substring(dotIndexes[0]+ 1, dotIndexes[1]) + secondLetter + word.substring(dotIndexes[1]+ 1, word.length);
                if(this.wordDictionary.has(simulatedStr))return true;
            }
        }
    }else{
       for(let letter = 0; letter <= 26; letter++){
                const firstLetter= String.fromCharCode(97 + letter);
                const simulatedStr = word.substring(0, dotIndexes[0]) + firstLetter + word.substring(dotIndexes[0] + 1, word.length);
                if(this.wordDictionary.has(simulatedStr))return true;
            }
    }

  return false;
};

/** 
 * Your WordDictionary object will be instantiated and called as such:
 * var obj = new WordDictionary()
 * obj.addWord(word)
 * var param_2 = obj.search(word)
 */




Trie solution: 

var TrieNode = function() {
    this.childrens = new Map();
    this.isEnd = false;
};

var WordDictionary = function() {
    this.root = new TrieNode();
};

/** 
 * @param {string} word
 * @return {void}
 */
WordDictionary.prototype.addWord = function(word) {
    let node = this.root
    for(const char of word){
        if(node.childrens.has(char)){
            node = node.childrens.get(char);
        }else{
            const newNode = new TrieNode();
            node.childrens.set(char, newNode);
            node = newNode;
        }
    }
    node.isEnd = true;
};

/** 
 * @param {string} word
 * @return {boolean}
 */
WordDictionary.prototype.search = function(word) {
    let node = this.root;
    for(const char of word){
        if(char !== "."){
          if(!node.childrens.has(char)) return false;
          node = node.childrens.get(char);
        }else{
          for(const children of node.childrens){
               if(_search(children, word.slice(charIndex+1, word.length))) return true;
          }
          return false;
        }
    }
};

const _search = (node, word) => {
    
}

/** 
 * Your WordDictionary object will be instantiated and called as such:
 * var obj = new WordDictionary()
 * obj.addWord(word)
 * var param_2 = obj.search(word)
 */
