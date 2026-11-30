//  on this day i have to practice all the previously solved question

// 1, starting with :- 217, duplicate number

// function duplicateNumber(nums){
//     let map = new Map();

//     for(let i=0;i<nums.length;i++){
//         if(map.has(nums[i])){
//             map.set(nums[i],map.get(nums[i])+1)
//         }else{
//             map.set(nums[i],1)
//         }if(map.get(nums[i])>1){
//             return true
//         }
//     }return false
// }
// console.log(duplicateNumber([1,2,3,7,4]));

// function containDuplicate(nums){
//     let map = new Map();

//     for(let i=0;i<nums.length;i++){
//         if(map.has(nums[i])){
//             return true;
//         }else{
//             map.set(nums[i],1)
//         }

//     }return false
// }
// console.log(containDuplicate([1,2,3,9,6]))


//  2, 