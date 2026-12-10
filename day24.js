// function moveZeroes(nums){
//     let left = 0;
//     let right = 1;
//     let temp=0;

//     while(right<nums.length){
//         if(nums[left]===0){
//             temp=nums[left];
//             nums[left]=nums[right];
//             nums[right]=temp;
//             left++;
//             right++;

//         }
//         else if(nums[left]!==0){
//             left++;
//             right++;
//         }
//     }return nums;
// }
// console.log(moveZeroes([0,1,0,3,12]));


function moveZeroes(nums){
    let left = 0;
    let right=0;
    let temp=0;

    while(right<nums.length){
        if(nums[right]!==0){
            temp=nums[left];
            nums[left]=nums[right];
            nums[right]=temp;
            left++;
            right++;

        }
        else if(nums[right]===0){
            right++;
        }
    }return nums;
}
console.log(moveZeroes([0,1,0,3,12]));