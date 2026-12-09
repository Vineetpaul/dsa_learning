// function reverseString(s){
//     let left = 0;
//     let right = s.length-1;
//     let temp=0;

//     while(left<right){
//         temp = s[left];
//         s[left] = s[right];
//         s[right] = temp;
//         left++;
//         right--;
//     }return s;
// }
// console.log(reverseString(["h","e","l","l","o"]));


// function validPalindrome(s){
//     let left=0;
//     s=s.replace(/[^a-zA-Z0-9]/g,'').toLowerCase();
//     let right = s.length-1;
    
//     if(s.length===0){
//         return true;
//     }

//     while(left<right){
//         if(s[left]===s[right]){
//             left++;
//             right--;
            
//         }else{
//             return false;
//         }
            
//     }return true;
// }
// console.log(validPalindrome("A man, a plan, a canal: Panama"));


// function twoSum(numbers, target) {
//     let left = 0;
//     let right = numbers.length-1;
    

//     while(left<right){
//         if(numbers[left]+numbers[right]<target){
//             left++;
//         }
//         if(numbers[left]+numbers[right]>target){
//             right--;
//         }
//         if(numbers[left]+numbers[right]===target){
//             return [numbers[left],numbers[right]];
//         }

//     }

// }
// console.log(twoSum([2,7,11,15],9));