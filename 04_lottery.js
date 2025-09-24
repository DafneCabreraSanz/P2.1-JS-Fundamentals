// Arrow function to generate a random number between min and max (inclusive)
const randomBetween = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

console.log("10 different lottery numbers of 5 digits each:");
const lotteryNumbers = new Set();

while (lotteryNumbers.size < 10) {
    const num = randomBetween(10000, 99999);
    lotteryNumbers.add(num);
}

lotteryNumbers.forEach(num => console.log(num));