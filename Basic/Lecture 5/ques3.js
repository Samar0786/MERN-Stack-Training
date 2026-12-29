
let a = 16 , b =17 , c = 15;


if ((a < b && a > c) || (a > c && a < b)){
    console.log(a);
}else if ((b < a && b > c) || (b < c && b > a)){
    console.log(b);
}else{
    console.log(c);
}

