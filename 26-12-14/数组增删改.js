var myArray = ['a','b','c','d','e',[1,2,3]]
// myArray.push('1123','22222',111,['1','2'],{'a':1})
// myArray['push']('1123','22222',111,['1','2'],{'a':1})
// console.log(myArray)
// console.log(myArray);

// myArray.pop()
// myArray.pop()
// myArray.pop()
// myArray.pop()
// myArray.unshift('1123')
// myArray.shift()
// myArray.shift()
// myArray.shift()
myArray.splice(0,3,'A','B','C')
myArray[0] = 'A'
myArray[2] = 'c'
console.log(myArray)