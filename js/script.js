const logItems = function (array) {
  for (let i = 0; i < array.length; i += 1) {
    console.log(`Номер: ${i + 1}, елемент: ${array[i]}`);
  }
};
logItems(["Mango", "Poly", "Ajax"]);

const calculateEngravingPrice = function (message, pricePerWord) {
  const newMessage = message.split(" ");
  const result = `Ціна гравірування слів ${newMessage} буде коштувати ${
    newMessage.length * pricePerWord
  } грн`;
  return result;
};
console.log(calculateEngravingPrice("Hello World", 100));

const findLongestWord = function (string) {
  const newString = string.split(" ");
  let longestWord = "";

  for (const word of newString) {
    if (word.length > longestWord.length) {
      longestWord = word;
    }
  }
  return longestWord;
};
console.log(findLongestWord("Lorem Ipsum Copybook"));

const text = function (string) {
  if (string.length <= 40) {
    return string;
  } else {
    return string.slice(0, 40) + "...";
  }
};
console.log(
  text(
    "Напиши функцію logItems(array), яка отримує масив і використовує цикл for, який для кожного елемента масиву буде виводити в консоль повідомлення в форматі [номер елемента] - [значення елемента]."
  )
);

const checkForSpam = function (message) {
  const lowMessage = message.toLowerCase();
  if (lowMessage.includes("spam") || lowMessage.includes("sale")) {
    return true;
  } else {
    return false;
  }
};
console.log(checkForSpam("Hello, SAle Spam"));

let input;
const numbers = [];
let total = 0;
const newFunction = function () {
  while (true) {
    input = prompt("Введіть ваше число:");
    if (input === null) {
      alert("Заповніть поле");
      break;
    } else {
      numbers.push(+input);
    }
  }
  for (const number of numbers) {
    total += number;
  }
  return `Загальна сума чисел ${numbers} дорівнює ${total}`;
};
console.log(newFunction());
