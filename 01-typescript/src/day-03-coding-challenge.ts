function processArray<T, U>(
    items: T[],
    transformer: (item: T) => U
): U[] {
    return items.map(item => transformer(item))
}

const names = ["priyesh", "roopal", "tadarsh"];
console.log(processArray(names, name => name.toUpperCase()));

const numbers = [1, 2, 3, 4];
console.log(processArray(numbers, number => number * 10));