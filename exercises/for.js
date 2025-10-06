console.log("!!!!!!! FOR !!!!!!");

// a
var word = ["perro", "gato", "caballo", "tigre", "león"];

for (var i = 0; i < word.length; i++) {
    alert(word[i]);
}

// b
for (var i = 0; i < word.length; i++) {
    var wordResult = word[i].substring(0, 1).toUpperCase() + word[i].substring(1);
    alert(wordResult);
}

// c
var sentence = "";
for (var i = 0; i < word.length; i++) {
    sentence += word[i] + " ";
}
alert(sentence.trim());

// d
var number;
number = [];
for (var i = 0; i < 10; i++) {
    number.push(i);
}
console.log("Array final:", number);
