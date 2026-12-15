// number = [3,2,3,4,5]

// number.forEach(function(t,index,){
//     console.log(`${t}--${index}--${person.greet()}`)
// },person);
// number.forEach(person.greet,person)
// number.forEach((element,index )=> {
//     console.log(element,index)
// });
// map()
number = [3,2,3,4,5]
// var doubeld = number.map(function(items){
//     return items*2
// })
// console.log(number)
// console.log(doubeld)
doubled = number.map(item => item *2)
console.log(doubled)

// doubled = number.map(item => item *2)
// console.log(doubled)
// doubeld = number.map(function(e,index,array){},thisValue)