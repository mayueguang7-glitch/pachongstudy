const crypto = require('crypto');
function MD5(s) { return crypto.createHash('md5').update(s, 'latin1').digest('hex'); }

function getMD5Value(deta) {
    var a = deta;
    var b = "\xa3\xac\xa1\xa3";
    var c = "fdjf,jkgfkl";
    var s = a + b + c;
    return MD5(s);
}
var a = getMD5Value('123');
console.log(a);