function charCount(str){

    let map = new Map();

    for(let i=0; i<str.length;i++){
        if(map.has(str[i])){
            map.set(str[i], map.get(str[i])+1);
        }else{
            map.set(str[i],1)
        }
    }return map
}

console.log(charCount("mississippi"));

// function jewelsAndStones(jewels,stones){
//     let jewelsMap = {};

//     for(let i=0; i<jewels.length;i++){
//         jewelsMap[jewels[i]] = true;
//     }

//     let totalJewels = 0;
//     for(let j=0;j<stones.length;j++){
//         if(jewelsMap[stones[j]]){
//             totalJewels++
//         }
//     }return totalJewels
// }

// console.log(jewelsAndStones("aA", "aAAbbbb"))


// function jewelsAndStones(jewels,stones){

//     let map = new Map();

//     for(let i=0;i<jewels.length;i++){
//         map.set(jewels[i],true);
//     }

//     let jewelsCount = 0;
//     for(j=0;j<stones.length;j++){
//         if(map.has(stones[j])){
//             jewelsCount++
//         }
//     }return jewelsCount
// }
// console.log(jewelsAndStones("aA","aAAbbbb"))