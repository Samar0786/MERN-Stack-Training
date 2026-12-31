
let month = 1;
let ans ;

switch(month){
    case 1:
        ans = 31;
        break;
    case 2:
        ans = 28;
        break;
    case 3:
        ans = 31;
        break;
    case 4:
        ans = 30;
        break;
    case 5:
        ans = 31;
        break;
    case 6:
        ans = 30;
        break;
    case 7:
        ans = 31;
        break;
    case 8:
        ans = 31;
        break;
    case 9:
        ans = 30;
        break;
    case 10:
        ans = 31;
        break;
    case 11:
        ans = 30;
        break;
    case 12:
        ans = 31;
        break;
    default:
        ans = "Invalid month";
}

console.log(ans);