// let words = [];

// function translate(value) {
//   return value.slice(1) + value[0] + "ay";
// }

// function addWord(value) {
//   words.push(value);
// }

// function getWords() {
//   return [...words];
// }

function pigLatinSentence() {
  return getWords()
    .map((value) => translate(value))
    .join(" ");
}

// addWord("Pig");
// addWord("Latin");
// addWord("sentences");
// addWord("are");
// addWord("hard");
// addWord("to");
// addWord("read");
// console.log(pigLatinSentence()); // igPay atinLay entencessay reaay ardhay otay eadray