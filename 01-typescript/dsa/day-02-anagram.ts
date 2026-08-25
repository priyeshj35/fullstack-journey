/**
 * check two string are anagram or not
 * anagram means two string have same character but in different order
 * example: "listen" and "silent" are anagram
 * 
 * brute-force approach is to sort both string and check if they are equal or not
 * optimized approach is to use hash map to count the frequency of each character in both string and check if they are equal or not
 * 
 * time complexity: O(n)
 * space complexity: O(n)
 */

const bruteforceAnangram = (str1: string, str2: string): boolean => {
    if (str1.length !== str2.length) {
        return false;
    }
    const sortedStr1 = str1.split("").sort().join("");
    const sortedStr2 = str2.split("").sort().join("");
    return sortedStr1 === sortedStr2;
}

const optimizedAnagram = (str1: string, str2: string): boolean => {
    if (str1.length !== str2.length) {
        return false;
    }
    const charCount: { [key: string]: number } = {};
    for (const char of str1) {
        charCount[char] = (charCount[char] || 0) + 1;
    }
    for (const char of str2) {
        if (!charCount[char]) {
            return false;
        }
        charCount[char]--;
    }
    return true;
}

const isAnagramOptimized = (str1: string, str2: string): boolean => {
    const freqChar: Map<string, number> = new Map();
    if(str1.length !== str2.length) {
        console.log("Both string have different length");
        return false;
    }
    console.log(`------------Looping ${str1} starts------------`);
    for (let s of str1) {
        console.log(`${s} of ${str1}`);
        // checking if map contains the character or not
        if(!freqChar.has(s)) {
            // if not then set it with 1 value
            console.log(`freqChar is not having char ${s} in ${str1}`);
            freqChar.set(s, 1)
        }else {
            //if yes then take it's value and increase it by one
            console.log(`Character found increasing it's value`);
            let val: number = freqChar.get(s)!;
            val++;
            console.log(`${s} found increasing ${val}`);
            freqChar.set(s, val);
            console.log('FreqChar: ', freqChar);
        }
    }
    console.log(`------------Looping ${str1} ends------------`);
    console.log(`------------Looping ${str2} starts------------`);
    for(let s of str2) {
        console.log(`${s} of ${str1}`);
        if(!freqChar.has(s)) {
            console.log(`${s} is not in ${freqChar} hence returning false`);
            return false
        } else {
            let val: number = freqChar.get(s)!;
            val--;
            console.log(`${s} is present in ${str2} so decresing it's value to: ${val}`);
            freqChar.set(s, val);
        }
    }
    console.log(`------------Looping ${str2} ends------------`);
    console.log(`------------Looping on freqChar values starts------------`);
    for(const val of freqChar.values()) {
        if(val !== 0) {
            console.log(`Value: ${val} is not 0 hence returning false`);
            return false;
        }
    }
    console.log(`------------Looping on freqChar values ends------------`);
    return true;
}
console.log(isAnagramOptimized("listen", "silent")); // true

// Above code is written by me, although below things point out by gpt:
/**
 * 1. last loop is really not required, 
 * we can check the value of the character in the second loop itself,
 * if it is 0 then we can return false.
 * 2. we are using map's functions like has, get and set in the loop,
 * while it can be updated in one statement using the nullish coalescing operator (??)
 * and may combine the logic like
 * freqChar.set(s, (freqChar.get(s) ?? 0) + 1);
 * 3. non null assertion operator (!) is used in the code, which is not a good practice,
 * we may return false if the value is undefined instead of using non null assertion operator.
 */

const isAnagramOptimizedGpt = (
  str1: string,
  str2: string
): boolean => {
  if (str1.length !== str2.length) {
    return false;
  }
  const frequency = new Map<string, number>();
  for (const char of str1) {
    frequency.set(
      char,
      (frequency.get(char) ?? 0) + 1
    );
  }
  for (const char of str2) {
    const count = frequency.get(char);
    if (count === undefined || count === 0) {
      return false;
    }
    frequency.set(char, count - 1);
  }
  return true;
};