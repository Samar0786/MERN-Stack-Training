let N = 25;
let ans = "";
switch(N){
    case 12:
        ans = "I am even";
        break;
    case 13:
        ans = "I am prime";
        break;
    case 25:
        ans = "I am odd";
        break;

    default:
        ans = "I am just a number";
        break;
}

console.log(ans);