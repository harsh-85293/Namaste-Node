//Modules protects their variables and functions from leaking
console.log("sum module executed");

var x = "hello world";

function calculatesum(a,b){
    const sum = a + b;
    console.log(sum);
}

console.log(module.exports);

module.exports = {
    x,
    calculatesum
    //bts below:
    // x : x, 
    // calculatesum : calculatesum,
}
/*
module.exports.x = x;
module.exports.calculatesum = calculatesum;
*/