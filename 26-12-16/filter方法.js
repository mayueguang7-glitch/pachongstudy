// number.forEach(person.greet, person)
// number.forEach((element, index) => {
//     console.log(element, index)
// });
// map()
number = [3, 2, 3, 4, 5]
// var doubeld = number.map(function(items) {
//     return items * 2
// })
// console.log(number)
// console.log(doubeld)
// doubled = number.map(item => item * 2)
// console.log(doubled)
// doubeld = number.map(function(e, index, array) {}, thisValue)
filtered = number.filter(function(item) {
    return item > 4;
})

console.log(filtered)