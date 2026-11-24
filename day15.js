// function containsDuplicate(nums){

//     let set = new Set();

//     for(let i=0; i<nums.length;i++){
//         if(set.has(nums[i])){
//             return true
//         }else{
//             set.add(nums[i])
//         }
//     }return false

// }
// console.log(containsDuplicate([1,2,3,1]))

// function twoSum(nums,target){

//     for(let i=0;i<nums.length;i++){
//         for(let j=1;j<nums.length;j++){
//             if(nums[i]+nums[j] === target){
//                 return [i,j]
//             }
//         }
//     }
// }
// console.log(twoSum([9,11,7,15],9))


function twoSum(nums,target){

    let map = new Map();

    for(let i=0; i<nums.length;i++){
        if(map.has(target-nums[i])){
            return [i,map.get(target-nums[i])]

        }else{
            map.set(nums[i],i)
        }
    }

}
console.log(twoSum([3, 2, 4], 6))