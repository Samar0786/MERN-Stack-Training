 //If you want to print up until 2 digit only  but don't print trailing zero after decimal
 //  or after 1 decimal number 
 
 function compoundinterest(P, R, T) {
    
    let compound = P*((1 + R/100)**T);
    let CI = compound - P;
    
    return Math.round(CI * 100) / 100;
    
}

let P = 150000 , R = 10 , T = 2 ;
console.log(compoundinterest(P, R,T));