// forEach()
// var myArray = [1,2,3,4,5]
// for (var i = 0;i<myArray.length;i++){
//     console.log(i*2)
// }

// forEach()
var myArray = [1,2,3,4,5]
// for (var i = 0;i<myArray.length;i++){
//     console.log(i*2)
// }

myArray.forEach(function(e){
    console.log(e*2)
})


// forEach()
// var myArray = [1,2,3,4,5]
//for (var i = 0;i<myArray.length;i++){
//     console.log(myArray[i])
//}

const person = {
    name:'yg',
    greet: function(){
        return (`hi,my name is${this.name}`)
    }
}

number = [1,2,3,4,5]

number.forEach(function(t,index,){
    console.log(`${t}--${index}--${person.greet}`)
},person);