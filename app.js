let inputBox = document.getElementById("inputBox");

function appendNumber(num) {
  inputBox.value += num;
}

function appendOperator(op) {
  inputBox.value += op;
}

function appendDecimal() {
  if (!inputBox.value.includes(".")) {
    inputBox.value += ".";
  }
}

function clearInput() {
  inputBox.value = "";
}

function deleteLast() {
  inputBox.value = inputBox.value.slice(0, -1);
}

function calculate() {
  try {
    inputBox.value = eval(inputBox.value);
  } catch {
    inputBox.value = "Error";
  }
}
