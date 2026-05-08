function fibs(n) {

    if (n <= 0) return [];
    if (n === 1) return [0];

    const result = [0, 1];

    for (let i = 2; i < n; i++) {
        result.push(result[i - 1] + result[i - 2]);
    }

    return result;
}

function fibsRec(n) {

    console.log("This was printed recursively");

    if (n <= 0) return [];
    if (n === 1) return [0];
    if (n === 2) return [0, 1];

    const prev = fibsRec(n - 1);

    const next = prev[prev.length - 1] + prev[prev.length - 2];

    return [...prev, next];
}

function merge(left, right) {

    const result = [];

    let i = 0;
    let j = 0;

    while (i < left.length && j < right.length) {

        if (left[i] < right[j]) {
            result.push(left[i]);
            i++;
        } else {
            result.push(right[j]);
            j++;
        }
    }

    return result
        .concat(left.slice(i))
        .concat(right.slice(j));
}

function mergeSort(arr) {

    if (arr.length <= 1) {
        return arr;
    }

    const mid = Math.floor(arr.length / 2);

    const left = mergeSort(arr.slice(0, mid));
    const right = mergeSort(arr.slice(mid));

    return merge(left, right);
}



console.log("Iterative Fibonacci:");
console.log(fibs(8));

console.log("\nRecursive Fibonacci:");
console.log(fibsRec(8));


console.log("\nMerge Sort Tests:");

console.log(mergeSort([]));

console.log(mergeSort([73]));

console.log(mergeSort([1, 2, 3, 4, 5]));

console.log(mergeSort([3, 2, 1, 13, 8, 5, 0, 1]));

console.log(mergeSort([105, 79, 100, 110]));

console.log(mergeSort([5, 2, 9, 1, 3]));
