// const obj = {
//     a:1,
//     b:2,
//     c:3

// }
// console.log(obj.a)

// var d = obj.a;
// var e = obj.b;
// var e = obj.c
// cconsole.log(d)
// cconsole.log(e)
// cconsole.log(f)
// var {a,b,c} = obj;
// var {a:a1,b:b1,c:c1} = obj;
// console.log(a1,b1)
// const obj= {
//     a:1,
//     b:2,
//     //c:3,
//     // n:5,
//     c:{
//         d:3,
//         e:4
//     }
// }
// const {a=0,b=0,c=0,n=0} = obj
// console.log(a,b,c,n)
// var {c:{d,e}} = obj;
// console.log(d,e)
function test({a,b}){
    // console.log(o)

    console.log(a,b)
    return [a,b]
}
const obj = {
    a:1,
    b:2
}
console.log(test(obj))