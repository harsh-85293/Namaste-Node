var name = "namaste node js"

var a = 10

var b = 20

console.log(name);
console.log(a + b);

//global is a part of nodejs not v8 engine it is a part of superpower given by node js

//console.log(global);//global object
//console.log(this);//empty object
console.log(globalThis);
console.log(globalThis === global);
