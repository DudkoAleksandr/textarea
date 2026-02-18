const textArea = document.querySelector(".texarea");
const btn = document.querySelector(".btn");
const btnZoom = document.querySelector(".btn__zoom");
const result = document.querySelector(".result");
const btnMin = document.querySelector(".btn__min");

let maxWord = "";
let minWord = "";
let maxNum = 0;
let minMum = Infinity;

btn.addEventListener("click", () => {
  minMaxWord();
  const pNum = document.createElement("p");
  const pWord = document.createElement("p");
  pNum.innerHTML = `Самое повторяющееся слово: ${maxWord}`;
  pWord.innerHTML = `Количество повторения: ${maxNum}`;
  result.append(pWord);
  result.append(pNum);
});

btnZoom.addEventListener("click", () => {
  textArea.classList.toggle("size");
});

btnMin.addEventListener("click", () => {
  minMaxWord();
  const pTexet = document.createElement("p");
  pTexet.innerHTML = `Самое редкое слово: ${minWord}`;
  result.append(pTexet);
});

function minMaxWord() {
  const wordStat = {};
  const wordsInput = textArea.value.split(" ");

  for (let word of wordsInput) {
    if (wordStat[word] === undefined) {
      wordStat[word] = 1;
    } else {
      wordStat[word] = wordStat[word] + 1;
    }
  }

  for (let wordsKey in wordStat) {
    if (wordStat[wordsKey] > maxNum) {
      maxNum = wordStat[wordsKey];
      maxWord = wordsKey;
    }
  }

  for (let wordsKeyMin in wordStat) {
    if (wordStat[wordsKeyMin] < minMum) {
      minWord = wordsKeyMin;
    }
  }
}

// at yellow dog city yellow yellow cat city  
// at dog city yellow yellow cat yellow city  
// at dog city yellow yellow cat city  
