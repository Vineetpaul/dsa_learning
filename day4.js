function maximumWealth(accounts){

    let maxWealth = 0;

    for(let i=0;i<accounts.length;i++){
        let temp = 0;

        for(let j=0;j<accounts[i].length;j++){
           temp = temp + accounts[i][j];
        }
        if(maxWealth<temp){
            maxWealth = temp;
        }
    }return maxWealth;
} 
console.log(maximumWealth([
  [1, 5],
  [7, 3],
  [7, 5]
]));
// Expected: 10