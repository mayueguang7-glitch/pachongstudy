//1. let与const (都是用来造变量盒子的关键字)
let page = 1;      //let:造一个可以改的值的盒子，页码可变化
const siteName = '爬虫练习';   //const:造一个不能改的盒子，不变的常量

//2. if /else (条件判断关键字:如果...就...  ,否则...)
//等号=（赋值），===3个等号（判断两边是否完全相等)
if (page === 1){
    //当小括号里的条件成立(为真)进行执行：
    console.log('现在正在抓取第一页:'+siteName);
}else{
    //当条件不成立（为假）时，执行这里：
    comsole.log('正在抓取其他页');
}

//3. function 与 return(函数与返回值结果关键字)
//把函数想象成一台"榨汁机":
//  -小括号里的currentpage 是入口（把数据扔进去）
//  -return 是出口（把加工好的结果吐出来给外面）
function getNextpage(currentpage){
    return currentpage + 1;    //算出下一页并且提交;return之后函数立刻结束
}

//调用榨汁机：把page (也就是1)扔进去，用新盒子next接住吐出来的2
let next = getNextpage(page);
console.log('下一页是第' + next + '页');
