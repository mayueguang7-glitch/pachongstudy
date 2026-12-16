// doubeld = number.map(function(e, index, array) {}, thisValue)
// filtered = number.filter(function(item) {
//     return item > 4;
// })

// console.log(filtered)
// console.log(doubeld)

number = [3, 2, 3, 4, 5]
// const sum = number.reduce(function(acc, cur) {
//     return acc + cur
// },0)
// console.log(sum)

// const sum = number.reduce(function(acc, cur) {
//     return acc + cur
// }, 0)
// console.log(sum)
// const sum = number.reduce((acc, cur) => {
//     return acc + cur
// }, 0)
// console.log(sum)
// n = number.reduce((acc, cur) => acc.concat(cur), [
// ]);
// console.log(n)
numberCounts = number.reduce((acc, cur) => {
    if (cur in acc) {
        acc[cur]++;
    } else {
        acc[cur] = 1
    }
    return acc;
}, {});
console.log(numberCounts)