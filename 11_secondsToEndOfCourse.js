//(Example: June 30, 2026, 23:59:59)
const endDate = new Date("2026-06-17T23:59:59");

function getSecondsRemaining() {
    const now = new Date();
    return Math.max(0, Math.floor((endDate - now) / 1000));
}

const intervalId = setInterval(() => {
    const seconds = getSecondsRemaining();
    console.log(`Seconds remaining to the end of the course: ${seconds}`);  
}, 1000);