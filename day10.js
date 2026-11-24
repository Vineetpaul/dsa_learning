function jewelsAndStones(jewels, stones) {
    let map = new Map();

    for (let i = 0; i < jewels.length; i++) {
        map.set(jewels[i], true);
    }

    let total = 0;

    for (let j = 0; j < stones.length; j++) {
        if (map.has(stones[j])) {
            total++
        }
    }return total
}
console.log(jewelsAndStones("aA", "aAAbbbb"));