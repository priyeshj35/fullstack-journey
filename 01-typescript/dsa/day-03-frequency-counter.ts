// Problem
// Given an array of numbers, return the first number that appears only once.
// If no number appears exactly once, return undefined.

function findFirstUnique(numbers: number[]): number | undefined {
    if(numbers.length === 0) {
        return undefined;
    } else if(numbers.length === 1) {
        return numbers[0]
    } else {
        const freqCount: Record<number, number> = {};
        for(let i of numbers) {
            freqCount[i] = (freqCount[i] ?? 0) + 1;
        }
        
        for(let j in freqCount) {
            if(freqCount[j] === 1) {
                return Number(j);
            }
        }
        return undefined;
    }
}

function findFirstUniqueGeneric<T>(items: T[]): T | undefined {
    if(items.length === 0) {
        return undefined;
    } else if (items.length === 1) {
        return items[0];
    } else {
        const freqCount = new Map<T, number>();

        for (const item of items) {
            freqCount.set(item, (freqCount.get(item) ?? 0) + 1);
        }

        for (const item of items) {
            if (freqCount.get(item) === 1) {
                return item;
            }
        }

        return undefined;
    }

}


// console.log(findFirstUnique([1, 2, 3, 3, 2, 4, 4]));
// console.log(findFirstUnique([]));
// console.log(findFirstUnique([2]));
// console.log(findFirstUnique([1, 2]));

console.log(findFirstUniqueGeneric([]));
console.log(findFirstUniqueGeneric([null]));
console.log(findFirstUniqueGeneric(["P", "R", "P"]));
console.log(findFirstUniqueGeneric([1, 2, 3, 3, 2]));