// Prompt 1 - first number
    var num1 = parseFloat(prompt("Enter first number:"));

    // Prompt 2 - second number
    var num2 = parseFloat(prompt("Enter second number:"));

    // Calculations
    var add = num1 + num2;
    var sub = num1 - num2;
    var mul = num1 * num2;
    var div = num2 !== 0 ? num1 / num2 : "Cannot divide by zero";

    // Output
    document.write("Addition: " + add + "<br>");
    document.write("Subtraction: " + sub + "<br>");
    document.write("Multiplication: " + mul + "<br>");
    document.write("Division: " + div + "<br>");