const isLeapYear = year => 
    (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);


console.log(isLeapYear(2000)); // true
console.log(isLeapYear(2025)); // false