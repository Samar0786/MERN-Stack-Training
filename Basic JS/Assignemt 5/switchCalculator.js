
let A = 5;
let B = 10;
let op = "-";
let ans ;
switch(op){
    case "+":
        ans = A+B;
        break;
    case "-":
        ans = A-B;
        break;
    case "*":
        ans = A*B;
        break;
    case "/":
        ans = Math.round(A/B);
        break;
    default :
        console.log("Invalid operator");
        break;
}

console.log(ans);