
// let day = 5;

// switch(day){
//     case 1 :
//         console.log("Monday");
//         break;
//     case 2 :
//         console.log("Tuesday");
//         break;
//     case 3 :
//         console.log("Wednesday");
//         break;
//     case 4 :
//         console.log("Thrusday");
//         break;
//     case 5 :
//         console.log("Friday");
//         break;
//     case 6 :
//         console.log("Sarurday");
//         break;
//     case 7 :
//         console.log("Sunday");
//         break;
//     default :
//         console.log("Wrong Day");
//         break;
// }


// let day = 6;

// switch(day){
//     case 1 :

//     case 2 :

//     case 3 :

//     case 4 :

//     case 5 :
//         console.log("Weekday");
//         break;
//     case 6 :

//     case 7 :
//         console.log("Weekend");
//         break;
//     default :
//         console.log("Not a valid day");
//         break;
// }

let num = 70;
let res ;
switch(true){
    case num >= 90 :
        res = "A";
        break;
    case num >= 75 :
        res = "B";
        break;
    case num >= 60 :
        res = "C";
        break;
    case num >= 40 :
        res = "D";
        break;
    case num < 40 :
        res = "F";
        break;
    default :
        res = "Invalid Marks";
        break;
}

console.log(res);