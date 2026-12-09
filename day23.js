function twoSum(numbers, target) {
    let left = 0;
    let right = numbers.length-1;
    

    while(left<right){
        if(numbers[left]+numbers[right]<target){
            left++;
        }
        else if(numbers[left]+numbers[right]>target){
            right--;
        }
        else if(numbers[left]+numbers[right]===target){
            return [left+1,right+1];
        }

    }

}
console.log(twoSum([2,7,11,15],26));
console.log(twoSum([2,7,11,15],9));
console.log(twoSum([2,3,4],6));