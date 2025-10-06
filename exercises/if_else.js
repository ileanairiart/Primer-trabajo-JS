console.log("!!!!!!! IF ELSE !!!!!!");

//A
var random;
random = Math.random();
if (random >= 0.5) {
    alert("if esle, A) Mayor que 0,5");
} else {
    alert(" if esle, A) Menor que 0,5");
}

// b
var age;
age = 50;
if (age < 2) {
    alert("if esle, B) Bebe");
} else if (age <= 12) {
    alert("if esle, B) Niño");
} else if (age <= 19) {
    alert("if esle, B) Adolescente");
} else if (age <= 30) {
    alert("if esle, B) Joven");
} else if (age <= 60) {
    alert("if esle, B) Adulto");
} else if (age <= 75) {
    alert("if esle, B) Adulto mayor");
} else {
    alert("if esle, B) Anciano");
}