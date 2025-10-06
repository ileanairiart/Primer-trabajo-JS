console.log("!!!!!!! ARRAYS !!!!!!");

var month = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

//a
console.log("A)", month[4], month[10]);

//b
console.log("B)", month.sort());

//C
month.unshift("Inicio")
month.push("Final")

console.log("C)", month);

//d
var month = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

month.shift();
month.pop();

console.log("D)", month);

//f
var month = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

console.log("F)", month.join(" - "));


//g
var copy;
month = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

copy = month.slice(4, 11);
console.log("G)", copy);





