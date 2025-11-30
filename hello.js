console.log("Hello World");

// Sort function - sorts an array in ascending or descending order
function sort(arr, order = 'asc') {
    if (!Array.isArray(arr)) {
        throw new Error('First argument must be an array');
    }
    
    // Create a copy to avoid mutating the original array
    const sorted = [...arr];
    
    if (order === 'asc') {
        return sorted.sort((a, b) => {
            if (a < b) return -1;
            if (a > b) return 1;
            return 0;
        });
    } else if (order === 'desc') {
        return sorted.sort((a, b) => {
            if (a > b) return -1;
            if (a < b) return 1;
            return 0;
        });
    } else {
        throw new Error('Order must be "asc" or "desc"');
    }
}

// Example usage
const numbers = [3, 1, 4, 1, 5, 9, 2, 6];
console.log('Original array:', numbers);
console.log('Sorted ascending:', sort(numbers, 'asc'));
console.log('Sorted descending:', sort(numbers, 'desc'));

const words = ['banana', 'apple', 'cherry', 'date'];
console.log('Original words:', words);
console.log('Sorted words:', sort(words, 'asc'));

