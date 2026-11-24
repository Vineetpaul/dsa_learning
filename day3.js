
const kidsWithCandies = (candies, extraCandies) => {
  if(candies.length === 0){
    throw new Error("Array is empty")
  }

  let max = candies[0];

  for(let i = 1;i<candies.length;i++){
    if(candies[i]>max){
        max = candies[i]
    }
  }

  let tempArray = new Array(candies.length);
  
  for(let i=0;i<candies.length;i++){
    if(candies[i]+extraCandies<max){
        tempArray[i] = false
    }
    else{
        tempArray[i] = true
    }
   
    
  }
  return tempArray;

};

console.log(kidsWithCandies([1, 2, 4], 2));
// Expected: [true, true, true, false, true]
