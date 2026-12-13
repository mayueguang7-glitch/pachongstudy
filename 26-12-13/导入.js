//const crypt = require('crypto-js')
//pwd = crypt.MD5('123').toString()
//console.log(pwd);

const mds = require('./导出')

res = mds('123')
console.log(res);