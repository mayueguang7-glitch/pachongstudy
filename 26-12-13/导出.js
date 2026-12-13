const crypt = require('crypto-js')

function mds(t){
    return crypt.MD5(t).toString()
}
module.exports = mds
//console.log(mds('123'))