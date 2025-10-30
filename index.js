// === State ===
let numberBank = [];
let evenNumbers = [];
let oddNumbers = [];

function addToNumberBank(number) {
  numberBank.push(number);
  render();
}

/** sorts numbers by evens or odd */
function sort() {
  const number = numberBank.shift();
  if (number % 2 === 0) {
    evenNumbers.push(number);
  } else {
    oddNumbers.push(number);
  }
  render();
}
// ** Sorts the first number in the number bank
function sortOne() {
  sort();
  render();
}

// ** Sorts all numbers in the number bank
function sortAll() {
  while (numberBank.length) {
    sort();
  }
  render();
}

// === Components ===

/** Form that allows user to add a number to the number bank or sort numbers */
function NumberForm() {
  const $form = document.createElement("form");
  $form.innerHTML = `
    <label>
      Add a number to the number bank
      <input name="number" type="number" />
    </label>
    <button type="submit" data-action="add"> Add number</button>
    <button type="submit" data-action="sort-one">Sort One</button>
    <button type="submit" data-action="sort-all">Sort All</button>
  `;
  $form.addEventListener("submit", (event) => {
    event.preventDefault();
    const action = event.submitter.dataset.action;

    if (action === "add") {
      const data = new FormData($form);
      const number = data.get("number");

      if (number === null || number === "") {
        return;
      }

      addToNumberBank(+number);
    } else if (action === "sort-one") {
      sortOne();
    } else if (action === "sort-all") {
      sortAll();
    }
  });

  return $form;
}

function NumberInBank(n) {
  const $span = document.createElement("span");
  $span.textContent = n;
  return $span;
}

function LabelNumberBank(label, numbers) {
  const $bank = document.createElement("section");
  $bank.classList.add("bank");
  $bank.innerHTML = `<h2>${label}</h2>
    <output></output>
    `;

  const $numbers = numbers.map(NumberInBank);
  $bank.querySelector("output").replaceChildren(...$numbers);
  return $bank;
}

// === Render ===
function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `<h1>Odds and Events</h1>
    <NumberForm></NumberForm>
    <NumberBank id="number-bank"></NumberBank>
    <NumberBank id="even-numbers"></NumberBank>
    <NumberBank id="odd-numbers"></NumberBank>
  `;
  $app.querySelector("NumberForm").replaceWith(NumberForm());
  $app
    .querySelector("#number-bank")
    .replaceWith(LabelNumberBank("Number Bank", numberBank));
  $app
    .querySelector("#even-numbers")
    .replaceWith(LabelNumberBank("Even Numbers", evenNumbers));
  $app
    .querySelector("#odd-numbers")
    .replaceWith(LabelNumberBank("Odd Numbers", oddNumbers));
}
render();
