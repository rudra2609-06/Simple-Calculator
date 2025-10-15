document.addEventListener("DOMContentLoaded", () => {
  console.log("Script loaded");

  const resultDisplay = document.getElementById("display-result");
  const btns = document.querySelectorAll(".btn");
  const operators = ["+", "-", "*", "/", "="];

  let firstNumber = "";
  let operator = "";
  let secondNumber = "";

  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = btn.textContent;

      if (value === "C") {
        firstNumber = "";
        operator = "";
        secondNumber = "";
        resultDisplay.textContent = "";

      } else if (!operators.includes(value)) {
        if (operator === "") firstNumber += value;
        else secondNumber += value;
        resultDisplay.textContent = firstNumber + operator + secondNumber;

      } else if (operators.includes(value) && value !== "=") {
        if (firstNumber === "") return;
        operator = value;
        resultDisplay.textContent = firstNumber + operator;

      } else if (value === "=") {
        if (firstNumber && operator && secondNumber) {
          const num1 = Number(firstNumber);
          const num2 = Number(secondNumber);
          let result;

          switch (operator) {
            case "+":
              result = num1 + num2;
              break;
            case "-":
              result = num1 - num2;
              break;
            case "*":
              result = num1 * num2;
              break;
            case "/":
              result = num1 / num2;
              break;
          }

          resultDisplay.textContent = `${firstNumber} ${operator} ${secondNumber} = ${result}`;

          firstNumber = "";
          operator = "";
          secondNumber = "";
        }
      }
    });
  });
});
