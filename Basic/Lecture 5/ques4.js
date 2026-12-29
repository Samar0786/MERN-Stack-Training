
let a = 10 , b = 0 , operator = "/";

if(operator === "*" || operator === "+" || operator === "-" || operator  === "/" ){
     if(operator  === "/" ){
        if(b == 0){
            console.log("divison by 0 not allowed");
        }else{
            console.log(a/b);
        }
     }else if (operator  === "+"){
        console.log(a+b);
     }else if (operator  === "-"){
         console.log(a-b);
     }else {
         console.log(a*b);
     }
}else{
    console.log("Unsopported Operator");
}