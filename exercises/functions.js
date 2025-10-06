console.log("!!!!!!! FUNCTIONS !!!!!!");

// a
function sum(a, b) {
    return a + b;
}
var result = sum(5, 8);
console.log("FUNCTIONS A) Resultado suma a):", result);


// b
function validSum(a, b) {
    if (isNaN(a) || isNaN(b)) {
        alert("FUNCTIONS B) Error: uno de los parámetros no es un número");
        return NaN;
    }
    return a + b;
}
console.log("FUNCTIONS B) Resultado suma b):", validSum(10, "hola"));


// c
function validateInteger(num) {
    return Number.isInteger(num);
}
console.log("FUNCTIONS C) validateInteger(5.3):", validateInteger(5.3));
console.log("FUNCTIONS C) validateInteger(10):", validateInteger(10));


// d
function wholeSum(a, b) {
    if (isNaN(a) || isNaN(b)) {
        alert("FUNCTIONS D) Error: uno de los parámetros no es un número");
        return NaN;
    }
    if (!Number.isInteger(a)) {
        alert("FUNCTIONS D) Primer número no entero, se redondeará");
        a = Math.round(a);
    }
    if (!Number.isInteger(b)) {
        alert("FUNCTIONS D) Segundo número no entero, se redondeará");
        b = Math.round(b);
    }
    return a + b;
}
console.log("FUNCTIONS D) Resultado sumaEntera:", wholeSum(4.7, 3.2));


// e
function validate(num) {
    if (!Number.isInteger(num)) {
        alert("FUNCTIONS E) Número no entero, se redondeará");
        return Math.round(num);
    }
    return num;
}

function finalSum(a, b) {
    if (isNaN(a) || isNaN(b)) {
        alert("FUNCTIONS E) Error: uno de los parámetros no es un número");
        return NaN;
    }
    a = validate(a);
    b = validate(b);
    return a + b;
}

console.log("FUNCTIONS E) Resultado sumaFinal:", finalSum(5.3, 2.8));
