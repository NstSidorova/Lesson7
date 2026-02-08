// Написать функцию, которая проверяет является ли слово палиндромом

const word1 = "Анна";
const word2 = "Кабак";
const word3 = "Кот";
function checkPalindrome(word: string) {
  return word.toLocaleLowerCase().split("").reverse().join("") === word.toLocaleLowerCase();
}
console.log(checkPalindrome(word1));
