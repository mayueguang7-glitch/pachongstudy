var url = 'https://example.com';   //目标网址
var page = 1;                      
var statuscode = 200;              //page 表示第 1 页；statuscode 表示网页返回的状态码（200 代表请求成功）
var success = true;                //用来标记这次抓取是不是成功了

var headers ={
    'User-Agent': 'Mozilla/5.0',
};                                 //爬虫发送请求时的“请求头（Headers）”，'User-Agent' 用来把程序伪装成正常浏览器。
var titles = ['标题1', '标题2', '标题3'];  //：存放爬下来的多条标题。
var nextpage = null;
var sign;                         //先占个位，准备等会儿把算出来的加密签名 sign 存进去。
console.log (typeof url);
console.log('共抓到' + titles.length + '条');  
//titles.length：. 读作“的”，length 是“长度/个数”。titles 数组里装了 3 条标题，所以 titles.length 的值就是数字 3。
console.log(page+1);    //输出2（数字相加）
console.log('1'+1);    //输出11（文字拼接）
console.log(typeof page); //输出 number(查看类型）




//var 网址 = 'https://example.com';
//var 当前页码 = 1;
//var 网站回的暗号 = 200;
//var 是否成功 = true;
//var 抓到的标题清单 = ['标题1', '标题2', '标题3'];
//var 下一页 = null; // 没有下一页了