//  practicing valid palindrome from memory

function isPalindrome(s){

     let left=0;
    
    s=s.replace(/[^a-zA-Z0-9]/g,'').toLowerCase();
    let right = s.length-1;
    
    if(s.length===0){
        return true;
    }

    while(left<right){
        if(s[left]===s[right]){
            left++;
            right--;
            
        }else{
            return false;
        }
            
    }return true;
}
console.log(isPalindrome("A man, a plan, a canal: Panama"))
console.log(isPalindrome("race a car"))
console.log(isPalindrome(""))