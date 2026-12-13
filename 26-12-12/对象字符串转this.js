// var car = new Object();
// car.color = 'red'
// car.name = 'bsj'
// car['xxx'] = 'aaa'
// car['run'] = function(){
// return"这是一个run方法"
// }
// console.log(car.run())
var person= {
    name:'李大爷',
    age:80,
    city:'bj',
    newage: function(){
        return this.age += 20;       
    },
};




// res = JSON.stringify(person)
// console.log(res,typeof res)

// res2 = JSONN.parse(res)
// console.log(res2,typeof res2)
console.log(person.newage())