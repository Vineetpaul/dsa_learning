// function reverseString(s){
//     let temp = 0;

//     for(let i=0;i<s.length/2;i++){
//         for(let j=s.length-1;j>s.length/2;j--){
//             temp = s[j];
//             s[j] = s[i];
//             s[i] = temp;
//         }
//     }return s;
// }
// console.log(reverseString(["h","e","l","l","o"]));

function reverseString(s){
    let left = 0;
    let right = s.length-1;
    let temp=0;

    while(left<right){
        temp = s[left];
        s[left] = s[right];
        s[right] = temp;

        left++;
        right--;
    }return s;
    
}
console.log(reverseString(["h","e","l","l","o"]));