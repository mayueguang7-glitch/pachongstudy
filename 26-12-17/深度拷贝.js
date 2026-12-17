// slice
// concat
// ...
// Array.from()

a1 = [1, 2, 3, 4, [5, 6]]

// a2 = a1.slice()

// a2[4][0] = 10
// console.log(a1[4])
// console.log(a2[4])
var a2 = JSON.parse(JSON.stringify(a1))
a2[4][0] = 10
console.log(a1[4])
console.log(a2[4])
console.log(a2)