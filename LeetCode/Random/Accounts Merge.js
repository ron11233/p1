You are given a list of accounts where each element accounts[i] is a list of strings, where the first element accounts[i][0] is a name, and the rest of the elements are emails representing emails of the account.

Now, we would like to merge these accounts. Two accounts definitely belong to the same person if there is some common email to both accounts. Note that even if two accounts have the same name, they may belong to different people as people could have the same name. A person can have any number of accounts initially, but all of their accounts definitely have the same name.

After merging the accounts, return the accounts in the following format: the first element of each account is the name, and the rest of the elements are emails in sorted order. The accounts themselves can be returned in any order.


  input- array of list of strings. 
  output- merged accounts
  rule: if have shared email they are same account.


  constraints
english letters? 
can array slot be empty? 
string length max

1 <= accounts.length <= 1000
2 <= accounts[i].length <= 10
1 <= accounts[i][j].length <= 30
accounts[i][0] consists of English letters.
accounts[i][j] (for j > 0) is a valid email.

example: [["ron", "r@g", "r@d"], ["amir","2@d"], ["ron", "d@x", "r@d"]]] return [["ron", "r@g", "r@d", "d@x"], ["amir","2@d"]]
tricky: [["ron", "r@g", "r@d"], ["ron","2@d"]] return  [["ron", "r@g", "r@d"], ["ron","2@d"]]
edge: [["a","r@a"]] return [["a","r@a"]]

approaches:
brute force: for each account -> iterate all other accounts(only go forward). if same name -> check if any email is same. if it is - merge it by adding to account and set to ensure no duplicate emails. push all values to new array of mergedaccounts. 

  a = accounts.length
  x = accounts[i].length - max 10

time:O(a*3x)*a = A^2 * x
space: O(a*x)

problem - iterating through same accounts many times

better: 
r@g -> 0
r@d -> 0,2
2@d -> 1

now iterate the invertedIndex map. add it to seen, and dfs each email accounts. group them. then merge at the end
what a fucking beautiful question 



  /**
 * @param {string[][]} accounts
 * @return {string[][]}
 */
var accountsMerge = function(accounts) {
    const invertedIndexes = mapEmailsToAccountsMap(accounts);
    const mergedAccountsIndexes = groupOverlappingAccounts(invertedIndexes, accounts);
    return mergeAccounts(mergedAccountsIndexes, accounts);
};



const mapEmailsToAccountsMap = (accounts) => { // returns map of email -> [accountIndexes]
    const emailToAccountIndex = new Map(); 

    for(let accountIndex = 0; accountIndex < accounts.length; accountIndex++){
        const accountEmails = accounts[accountIndex];
      
        for(let emailIndex = 1; emailIndex < accountEmails.length; emailIndex++){
            const email = accountEmails[emailIndex];
            if(!emailToAccountIndex.has(email)) emailToAccountIndex.set(email, []);
            emailToAccountIndex.get(email).push(accountIndex);
        }
    }
  
  return emailToAccountIndex;
}


const groupOverlappingAccounts = (invertedIndexes, accounts) => { //returns array of array of ints [[1,2,3], [4]] 
    const groupedAccountIds = [];
    const seen = new Set();
    for(let accountIndex = 0; accountIndex <accounts.length; accountIndex++ ){
        const overlappingAccounts = new Set();
        seen.add(accountIndex);
        overlappingAccounts.add(accountIndex);
        
        fillOverlappings(invertedIndexes, seen, overlappingAccounts, accounts, accountIndex);

        groupedAccountIds.push([...seen])
    }
  
    return groupedAccountIds;
}

const fillOverlappings = (invertedIndexes, seen, overlappingAccounts, accounts, accountIndex) => {
    const accountEmails = accounts[accountIndex];
    for(let emailIndex = 1; emailIndex < accountEmails.length; emailIndex++){
    const email = accountEmails[emailIndex];
    const accountIds= invertedIndexes.get(email);

      for(const id of accountIds){
          if(overlappingAccounts.has(id))continue;
          overlappingAccounts.add(id);
          seen.add(id);'
  
          fillOverlappings(invertedIndexes, seen, overlappingAccounts, accounts, id);
      }
    }
}


const mergeAccounts = (mergedAccountsIndexes, accounts) => { // returns array of array of strings: merged accounts
     const mergedAccounts = [];
      
     for(const accountIndexes of mergedAccountsIndexes){
         const accountEmails = new Set();
         const name = accounts[accountIndexes[0][0]][0];
           
         for(const accountIndex of accountIndexes){
             const accountEmails = accounts[accountIndex];

              for(let emailIndex = 1; emailIndex < accountEmails.length; emailIndex++){
                accountEmails.add(accountEmails[emailIndex]);
              }
         }
         mergedAccounts.push([name, ...accountEmails]);
     }
    return mergedAccounts;
}



