/**
 *Problem Statement: Given an array of numbers and a target, find two different numbers whose sum equals the target.
 * numbers = [2, 7, 11, 15]
 * target = 9
 * Output: [0, 1] (because 2 + 7 = 9)
 * 
 * Approach: Brute Force
 *  Pick one number.
    Pick another number after it.
    Add them.
    Check whether the result equals target.
    If yes → return their indices.
    Otherwise continue.
    If nothing works → return something indicating no solution.
 */

const twoSum = (numbers: number[], target: number): number[] | null => {
    for (let i = 0; i < numbers.length; i++) {
        for (let j = i + 1; j < numbers.length; j++) {
            if (numbers[i] + numbers[j] === target) {
                return [i, j];
            }
        }
    }
    return null;
}

const twoSumOptimized = (numbers: number[], target: number): number[] | null => {
    const numMap: Map<number, number> = new Map();

    for (let i = 0; i < numbers.length; i++) {
        const complement = target - numbers[i];
        if (numMap.has(complement)) {
            return [numMap.get(complement)!, i];
        }
        numMap.set(numbers[i], i);
    }

    return null;
};

console.log(twoSum([2, 7, 11, 15], 9));
console.log(twoSum([2, 7, 11, 15], 18));
console.log(twoSum([2, 7, 11, 15], 22));
console.log(twoSum([2, 7, 11, 15], 30));
console.log(twoSumOptimized([2, 7, 11, 15], 9));
console.log(twoSumOptimized([2, 7, 11, 15], 18));
console.log(twoSumOptimized([2, 7, 11, 15], 22));
console.log(twoSumOptimized([2, 7, 11, 15], 30));
console.log(twoSum([3, 3], 6));
console.log(twoSumOptimized([3, 3], 6));