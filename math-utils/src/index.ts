export function sum(numbers: number[]) {
    let sum = 0;
    for(let i = 0; i < numbers.length; i++) {
        sum += numbers[i];
    };
    return sum;
};

export function max(numbers: number[]) {
    if (numbers.length === 0) {
        throw new Error("max requires at least one element");
    }
    let maxValue = numbers[0];
    for(let i = 0; i < numbers.length; i++) {
        maxValue = Math.max(maxValue, numbers[i]);
    };
    return maxValue;
};

export function min(numbers: number[]) {
    if (numbers.length === 0) {
        throw new Error("min requires at least one element");
    };
    let minValue = numbers[0];
    for(let i = 0; i < numbers.length; i++) {
        minValue = Math.min(minValue, numbers[i]);
    };
    return minValue;
};

export function average(numbers: number[]) {
    let total = sum(numbers);
    let numberOfValues = numbers.length;
    return total / numberOfValues;
}

export function median(numbers: number[]) {
    if (numbers.length === 0) {
        throw new Error("median requires at least one element");
    };
    numbers = [...numbers].sort((a, b) => a - b);
    const half = Math.floor(numbers.length / 2);
    return (numbers.length % 2 ? numbers[half] : (numbers[half - 1] + numbers[half]) / 2);
};