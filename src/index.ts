// Sample TypeScript file for debugging
console.log("Starting TypeScript debugging test...");

function greetUser(name: string): string {
    // Set a breakpoint here
    const greeting = `Hello, ${name}!`;
    console.log(greeting);
    return greeting;
}

function calculateSum(a: number, b: number): number {
    // Set a breakpoint here
    const result = a + b;
    console.log(`Sum of ${a} + ${b} = ${result}`);
    return result;
}

// Main execution
const userName = "Developer";
const result = greetUser(userName);

const sum = calculateSum(10, 25);

console.log("TypeScript debugging test completed.");
console.log(`Final result: ${result}, Sum: ${sum}`);