const { getWords } = require("./addgetwords.js");

function translate(value) {
  return value.slice(1) + value[0] + "ay";
}

function pigLatinSentence() {
  return getWords()
    .map((value) => translate(value))
    .join(" ");
}

module.exports = {
  pigLatinSentence,
};