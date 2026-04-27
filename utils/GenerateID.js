module.exports = (string) => {
    let s = "";
    for (let i = 0; i < 10; i++) {
        s+= Math.floor((Math.random()*9)+1);
    }
    return string+"-"+s;
}
