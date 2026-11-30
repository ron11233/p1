Design a simplified version of Twitter where users can post tweets, follow/unfollow another user, and is able to see the 10 most recent tweets in the user's news feed.

Implement the Twitter class:

Twitter() Initializes your twitter object.
void postTweet(int userId, int tweetId) Composes a new tweet with ID tweetId by the user userId. Each call to this function will be made with a unique tweetId.
List<Integer> getNewsFeed(int userId) Retrieves the 10 most recent tweet IDs in the user's news feed. Each item in the news feed must be posted by users who the user followed or by the user themself. Tweets must be ordered from most recent to least recent.
void follow(int followerId, int followeeId) The user with ID followerId started following the user with ID followeeId.
void unfollow(int followerId, int followeeId) The user with ID followerId started unfollowing the user with ID followeeId.


  1 <= userId, followerId, followeeId <= 500
0 <= tweetId <= 10^4
All the tweets have unique IDs.
At most 3 * 10^4 calls will be made to postTweet, getNewsFeed, follow, and unfollow.
A user cannot follow himself.
  

each user has - 
  followers[userId] - list
  posts[] - list ordered by date 

get newsFeed - 
  brute force: every time iterate through all followers have a maxHeap put all of their posts inside. if u sort userPosts u can just take top 10 of each one. 

  followers.length = f 
  
  time O(f*10)
  space:  O(10) 
  
  problem - recalculate every time all posts


  better: have newsFeed[] Max heap in every user. then when user makes a post - it runs on his followers list and for each one add to the follower newsFeed his post. 

  getnewsfeed will be O(1) time and O(10) space. 

  postTweet will be O(flog10 - f followers push to heap with 10 slots) time and O(1) space and it will add newsFeed maxHeap with adds O(10) space. 








  
var Twitter = function() {
    this.followers = []
    this.posts = [];
    this.newsFeed = new MaxPriorityQueue();
};

/** 
 * @param {number} userId 
 * @param {number} tweetId
 * @return {void}
 */
Twitter.prototype.postTweet = function(userId, tweetId) {
    this.posts.push(tweetId);

    for(const followerId of this.followers){
        const follower = getFollower();
        follower.newsFeed.enqueue(tweetId);
    }
};

/** 
 * @param {number} userId
 * @return {number[]}
 */
Twitter.prototype.getNewsFeed = function(userId) {
      //empty queue and reput all items
};

/** 
 * @param {number} followerId 
 * @param {number} followeeId
 * @return {void}
 */
Twitter.prototype.follow = function(followerId, followeeId) {
    
};

/** 
 * @param {number} followerId 
 * @param {number} followeeId
 * @return {void}
 */
Twitter.prototype.unfollow = function(followerId, followeeId) {
    
};

/** 
 * Your Twitter object will be instantiated and called as such:
 * var obj = new Twitter()
 * obj.postTweet(userId,tweetId)
 * var param_2 = obj.getNewsFeed(userId)
 * obj.follow(followerId,followeeId)
 * obj.unfollow(followerId,followeeId)
 */
