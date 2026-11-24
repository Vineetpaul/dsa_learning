// function runningSum(arr) {

//     let temp = new Array(arr.length);
//     temp[0] = arr[0];

//     for (let i = 1; i < arr.length; i++) {

//         temp[i] = temp[i-1] + arr[i];

//     }return temp

// }
// runningSum([1,2,3,4])


// function kidsWithCandies(candies,extraCandy){

//     let max = candies[0];
//     for(let i=1;i<candies.length;i++){
//         if(candies[i]>max){
//             max = candies[i]
//         }
//     }

//     let tempArray = new Array(candies.length);
//     for(let i=0;i<candies.length;i++){
//         if(candies[i]+extraCandy<max){
//             tempArray[i] = false
//         }else{
//             tempArray[i] = true
//         }
//     } return tempArray
// }
// kidsWithCandies([2,3,5,1,3],3)

// function findMin(arr){

//     let min = arr[0];
//     for(let i=1;i<arr.length;i++){
//         if(arr[i]<min){
//             min = arr[i]
//         }
//     }return console.log(min);
// }
// findMin([4, -2, 7, 1]);


// function sumArray(arr){

//     if(arr.length === 0){
//         return 0;
//     }
//     let temp = 0;

//     for(let i=0;i<arr.length;i++){
//         temp = temp + arr[i];
//     }return temp
// }
// sumArray([10,-3,-7])


// function findWealth(arr){

//     let totalWealth = 0;
//     for(let i=0;i<arr.length;i++){
//         let temp = 0;
//         for(let j=0;j<arr[i].length;j++){
//             temp = temp + arr[i][j];
            
//         }
//         if(totalWealth<temp){
//             totalWealth = temp;
//         }
         
//     }return totalWealth;
    
// }
// findWealth([[1,2,3],[1,2,3]]);