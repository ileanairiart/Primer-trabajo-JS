
console.log("!!!!!!! STRINGS !!!!!!");

//a
var text1 = "programacion";

console.log("A)", text1.toUpperCase());

//B
var text2, first5;

text2 = "programacionweb";
first5 = text2.substring(0, 5);

console.log("B)", first5);

//c
var text3, last3;

text3 = "programacioninicial";
last3 = text3.substring(16, 20);

console.log("C)", last3);

//d
var text4, result;

text4 = "pROGRAMACIONWEB";
result = text4.substring(0, 1).toUpperCase() + text4.substring(1).toLowerCase();

console.log("D)", result);

//E
var text5, espacio;

text5 = "hola mundo";
space = text5.indexOf(" ");

console.log("E) posición del espacio: ", space);

//F
var text6, space1, word1, word2, result;
text6 = "dESARROLLO pROGRAMACION";
space1 = text6.indexOf(" ");
word1 = text6.substring(0, space1);
word2 = text6.substring(space1 + 1);
var result = word1.substring(0, 1).toUpperCase() + word1.substring(1).toLowerCase() + " " +
    word2.substring(0, 1).toUpperCase() + word2.substring(1).toLowerCase();
console.log("F)", result);