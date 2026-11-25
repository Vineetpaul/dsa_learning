// var containsDuplicate = function(nums) {
//     let set = new Set();

//     for(let i=0;i<nums.length;i++){
//         if(set.has(nums[i])){
//             return true
//         }else{
//             set.add(nums[i])
//         }
//     }return false
// };
// console.log(containsDuplicate([1,2,3,4,4]))

// var twoSum = function(nums, target) {
//     let map = new Map();

//     for(let i=0;i<nums.length;i++){
//         if(map.has(target-nums[i])){
//             return [map.get(target-nums[i]),i];
//         }else{
//             map.set(nums[i],i)
//         }
//     }
// };
// console.log(twoSum([2,7,11,15],9))


// function isAnagram(s,t){

//     if(s.length !== t.length){
//         return false
//     };

//     let map = new Map();

//     for(let i=0;i<s.length;i++){
//         if(map.has(s[i])){
//             map.set(s[i],map.get(s[i])+1)
//         }else{
//             map.set(s[i],1)
//         }
//     }

//     for(let j=0;j<t.length;j++){
//         if(map.has(t[j])){
//             map.set(t[j],map.get(t[j])-1)
//             if(map.get(t[j])<0){
//                 return false
//             }
//         }else{
//                 return false
//             }
//     }return true
// };
// console.log(isAnagram("anagram","gramana"))


// function majorityElement(nums) {

//     let map = new Map();

//     for (let i = 0; i < nums.length; i++) {
//         if (map.has(nums[i])) {
//             map.set(nums[i], map.get(nums[i]) + 1);
            

//         }else {
//             map.set(nums[i], 1)
//         }if(map.get(nums[i])>nums.length/2){
//                 return nums[i]
//             }
//     } 
//     // for(let j=0;j<nums.length;j++){
//     //     if(map.get(nums[j])>nums.length/2){
//     //         return nums[j]
//     //     }

//     // }

// }
// console.log(majorityElement([1,2,2,2,2,2,3,3,3]))