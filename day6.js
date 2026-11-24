function runningSum(arr){

    let temp = new Array(arr.length);
    temp[0] = arr[0];

    for(let i=1;i<arr.length;i++){
        temp[i] = temp[i-1] + arr[i];
    }
    console.log(temp)
    return temp


}
runningSum([1,2,3,4])

function kidsWithCandies(candies, extraCandies) {

    let max = candies[0];
    for(let i=1;i<candies.length;i++){
        if(max<candies[i]){
            max = candies[i];
        }
    }

    let tempArray = new Array(candies.length);

    for(let i=0;i<candies.length;i++){
        if(candies[i]+extraCandies<max){
            tempArray[i] = false
        }else{
            tempArray[i] = true
        }
    } return tempArray
  
}

kidsWithCandies([2, 3, 5, 1, 3],3)