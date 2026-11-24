function runningSum(arr){

    let temp = new Array(arr.length);
    if(arr.length === 0){
        throw new Error("Array is empty")
    }
   temp[0] = arr[0];
    for(let i=1;i<arr.length;i++){
        temp[i] = temp[i-1] + arr[i]
    }
    return temp;
}

console.log(runningSum([2, 5, 1, 3]));