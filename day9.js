// function toLower(str){
//     let lower = "";

//     for(let i=0;i<str.length;i++){
//         let code = str.charCodeAt(i);

//         if(code>=65 && code <=90){
//             code = code+32;
//             lower+=String.fromCharCode(code)
//         }else{
//             lower+=str[i]
//         }
//     }return lower 
// }
// console.log(toLower("Hello"))


// function numJewelsInStones(jewels, stones){

//     let count = {};

//     for(let i=0;i<stones.length;i++){
//         for(let j=1;j<stones.length;j++){
//             if(stones[i] === stones[j]){
//                 count = stones[i];
//             }
//         }
//     }
//     let total = 0;

//     for(let k=0;k<jewels.length;k++){
//         if(jewels[k] === count){
//             total = count.length;

//         }
//     }
//     return total

// }
// console.log(numJewelsInStones("aA", "aAAbbbb"));


function jewelsAndStones(jewels, stones){

    let jewelMap = {};

    for(let i=0;i<jewels.length;i++){
        jewelMap[jewels[i]] = true;
    }
    console.log(jewelMap)

    let total = 0;
    for(let j=0;j<stones.length;j++){
        if(jewelMap[stones[j]]){
            total++;
        }
    } return total

}
console.log(jewelsAndStones("aA", "aAAbbbb"));


