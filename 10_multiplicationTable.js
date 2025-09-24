function printMultiplicationTable(number) {
    for (let i = 1; i <= 10; i++) {
        console.log(`${number} x ${i} = ${number * i}`);
    }
}

// Print multiplication table for 5
printMultiplicationTable(5);

// Print multiplication tables for numbers 1 through 10
for (let n = 1; n <= 10; n++) {
    console.log(`\nMultiplication table for ${n}:`);
    printMultiplicationTable(n);
}