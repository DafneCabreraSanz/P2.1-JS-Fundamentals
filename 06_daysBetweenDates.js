function daysBetweenDates(date1, date2) {
    const d1 = new Date(date1);
    const d2 = new Date(date2);
    const nOfDays = 1000 * 60 * 60 * 24;

    return Math.abs(Math.floor((d2 - d1) / nOfDays));
}

console.log(daysBetweenDates("2025-09-21", "2025-09-01")); // 20
