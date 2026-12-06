// ====== 实验一，关键字与大小写 =====
// var for ='你好‘
var For = '你好';
console.log(For);

// ======实验二，千万别用“官方自带工具名”当变量名 =====
// 1. 正常使用官方自带的 Number()工具，把文字'100'变成正真的数字 100
var num1 = Number('100');
console.log(num1 + 1);           //输出，101（说明真的变成数字，能做加法）
 
// 2.反面教材：手欠把官方工具 Number 覆盖成了普通文字
Number = '我是一段普通文字';
console.log(Number);             //输出，我是一段普通文字

// 3. 此时再想用 Number() 把'200'变数字 -- 直接崩溃爆错!
var num2 = Number('200');        //报错；TypeError: Number is not a function
console.log(num2); 
