
let a = 3 , b = 4 , c = 5;

let a2 = a*a;
let b2 = b*b;
let c2 = c*c;

if(a>b && a > c ){
    if((2*a2) < (b2+c2+a2)){
        console.log(1);
    }else if((2*a2) > (b2+c2+a2)){
        console.log(3);
    }else{
        console.log(2);
    }
}else if(b>a && b>c){
    if((2*b2) < (b2+c2+a2)){
        console.log(1);
    }else if((2*b2) > (b2+c2+a2)){
        console.log(3);
    }else{
        console.log(2);
    }
}else{
    if((2*c2) < (b2+c2+a2)){
        console.log(1);
    }else if((2*c2) > (b2+c2+a2)){
        console.log(3);
    }else{
        console.log(2);
    }
}
