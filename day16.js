// function isAnagram(s, t) {

//     let map = new Map();

//     if (s.length !== t.length) {
//         return false
//     }

//     for (let i = 0; i < s.length; i++) {
//         if (map.has(s[i])) {
//             map.set(s[i], map.get(s[i]) + 1)
//         } else {
//             map.set(s[i], 1)
//         }
//     }

//     for (let j = 0; j < t.length; j++) {
//         if (map.has(t[j])) {

//             map.set(t[j], map.get(t[j]) - 1);
//             if(map.get(t[j])<0){
//                 return false
//             }

//         } else {
//             return false
//         }

//     } return true

// }
// console.log(isAnagram("anagram", "graemaa"));


function isAnagram(s,t){

    if(s.length !== t.length){
        return false
    }

    let firstSort = s.split("").sort().join("");
    let secondSort = t.split("").sort().join("");

    if(firstSort === secondSort){
        return true
    }return false
}
console.log(isAnagram("aklacholo","aklaiholo"))