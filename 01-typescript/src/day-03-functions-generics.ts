// 1. Generic Identity
function identity<T>(value: T): T {
    return value;
}
console.log("-----------Generic Identity-----------");
console.log(identity("hello"));
console.log(identity(123));
console.log(identity(true));
console.log(identity({name: "Priyesh"}));
console.log(identity([1, 2, 3]));
console.log("-----------Generic Identity-----------");

// 2. Generic First element, think about why we return undefined
function getFirst<T>(item: T[]): T | undefined {
    return item[0];
}
console.log("-------------Generic First-----------");
console.log(getFirst([1, 2, 3]));
console.log(getFirst(["React", "JS", "TS"]));
console.log(getFirst([])); // it may return undefined, hence we used | undefiend in types
console.log("-------------Generic First-----------");

// 3. Generic Pair
function createPair<T, U>(first: T, second: U): [T, U] {
    return [first, second]
}

console.log("----------------Generic Pair-----------");
console.log(createPair("Priyesh", 32));
console.log(createPair(true, null));
console.log(createPair(undefined, null));
console.log("----------------Generic Pair-----------");

// 4. Generic Constraints
function getLength<T extends {length: number}>(
    val: T
): number {
    return val.length;
}

console.log("-------Generic Constraints---------");
console.log(getLength("Priyesh"));
console.log(getLength([1, 2, 3]));
console.log(getLength({length: 10}));
console.log("-------Generic Constraints---------");

// 5. unknown
function processValue(val: unknown): void {
    if (typeof val === "string"){
        console.log(val.toUpperCase());
    } else if (typeof val === "number" ) {
        console.log(val * 2);
    } else if(typeof val === "boolean") {
        console.log("Boolean Value");
    } else {
        console.log("Unknown type");
    }
}

console.log("-----------unknown-----------");
console.log(processValue("something"));
console.log(processValue(22));
console.log(processValue(true));
console.log(processValue({}));
console.log(processValue([]));
console.log(processValue(undefined));
console.log(processValue(null));
console.log("-----------unknown-----------");