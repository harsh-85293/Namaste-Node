//scopes
// function x(){
//     const x  = 10
    
//     function b(){
//         console.log("b");
//     }
// }

//console.log(a);//here a cannot be accessed due to scope

//IIFE - Immediately Invoked Function\

(function(){
    //All code of module is put here when the file is in require that file's function and variables
    var a = 100;
})();

var a = 100

//below is how iife works
// (function (module, require){
//         function calculatemultiply(a, b){
//         const result =  a * b;
//         console.log(result);
//         }
//         module.exports = {calculatemultiply};
// })();