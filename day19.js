// function singleNumber(nums){

//     let map = new Map();

//     for(let i=0;i<nums.length;i++){
//         if(map.has(nums[i])){
//             map.set(nums[i],map.get(nums[i])+1)
//         }else{
//             map.set(nums[i],1)
//         }
        
//     }
//     for(let j=0;j<nums.length;j++){
//         if(map.get(nums[j])===1){
//             return nums[j]
//         }
//     }
// }
// console.log(singleNumber([1,2,4,2,1]))


function singleNumber(nums){
    let start = 0;
    for(let i=0;i<nums.length;i++){
       start^=nums[i]
    }return start
}
console.log(singleNumber([1,2,4,2,1]))