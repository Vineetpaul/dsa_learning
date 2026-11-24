// function isEven(num) {
//     if (num % 2 === 0) {
//         return true
//     }
//     else { return false }
// }
// isEven(4);

function sumArray(arr){
    let temp = 0;

    for(let i=0;i<arr.length;i++){
        temp = temp + arr[i];
    }
    return temp
}
sumArray([1,3,5]);


function findMin(arr){
    let min = arr[0]; 

    for(let i=1;i<arr.length;i++){
        if(arr[i]<min){
            min = arr[i]
        }
    }
    return min;
}
findMin([4,2,3,5])