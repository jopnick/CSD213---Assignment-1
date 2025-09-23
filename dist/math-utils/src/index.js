export function sum(numbers = []) {
    return numbers.reduce((a, b) => a + b);
} // – total of all elements
export function max(numbers = []) {
    return Math.max(...numbers);
} // – largest element
export function min(numbers = []) {
    return numbers.reduce((a, b) => (a < b) ? a : b);
} // – smallest element
export function average(numbers = []) {
    const result = sum(numbers) / numbers.length;
    return result;
} // – mean of the array
// – middle value (or average of the two middle values for even‑length arrays)
export function median(numbers = []) {
    if (numbers.length % 2 === 0) {
        const middle = Math.floor(numbers.length / 2);
        return average([numbers[middle], numbers[middle - 1]]);
    }
    else {
        const middle = Math.floor(numbers.length / 2);
        return numbers[middle];
    }
}
