function removeDuplicates(arr) {

    let set = new Set(arr);
    return [...set];

}
console.log(removeDuplicates([1, 2, 3, 4, 4, 5, 3]));