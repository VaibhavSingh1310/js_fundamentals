function addition(num1,num2){
    return num1+num2;  
}
function subtraction(num1,num2){
    return num1-num2;
}
function multiplication(num1,num2){
    return num1*num2;
}
function division(num1,num2){
    return num1/num2;
}
switch (operator) {
    case "+":
        result = addition(num1, num2);
        break;
    case "-":
        result = subtraction(num1, num2);
        break;
    case "*":
        result = multiplication(num1, num2);
        break;
    case "/":
        if (num2=== 0) {
            result = "denominator cannot be zero"
        } else {
            result = division(num1, num2);
        }
        break;
    default:
        result ="Invalid";
}
