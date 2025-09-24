// Arrow function to generate a random number between min and max (inclusive)
const randomBetween = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

// 10 random numbers between 0 and 99999
console.log("Random numbers between 0 and 99999:");
for (let i = 0; i < 10; i++) {
    console.log(randomBetween(0, 99999));
}

console.log("\nRandom numbers between 10 and 40:");
for (let i = 0; i < 10; i++) {
    console.log(randomBetween(10, 40));
}

console.log("\nRandom numbers between 18 and 90:");
for (let i = 0; i < 10; i++) {
    console.log(randomBetween(18, 90));
}

console.log("\nRandom numbers between 1980 and 2020:");
for (let i = 0; i < 10; i++) {
    console.log(randomBetween(1980, 2020));
}