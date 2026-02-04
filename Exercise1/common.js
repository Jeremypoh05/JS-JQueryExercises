$(document).ready(function () {
  let firstNumber = "";
  let secondNumber = "";
  let operator = "";

  // Number buttons
  $(".btn.number").on("click", function () {
    let value = $(this).data("value");

    if (operator === "") {
      firstNumber += value;
      $("#display").val(firstNumber);
      console.log(value);
    } else {
      secondNumber += value;
      $("#display").val(firstNumber + operator + secondNumber);
      console.log(value);
    }
  });

  // Operator button
  $(".btn.operator").on("click", function () {
    operator = $(this).data("value"); // "+"
    $("#display").val(firstNumber + operator);
    console.log(operator);
  });

  // Equals button
  $("#equals").on("click", function () {
    let num1 = parseInt(firstNumber);
    let num2 = parseInt(secondNumber);
    let result;

    if (operator === "+") {
      result = num1 + num2;
    }

    $("#display").val(result);
    console.log(result);

    // Reset / allow continue calculation
    firstNumber = result.toString();
    secondNumber = "";
    operator = "";
  });

  // Clear button
  $("#clear").on("click", function () {
    firstNumber = "";
    secondNumber = "";
    operator = "";
    $("#display").val("");
    console.log("Cleared");
  });
});
