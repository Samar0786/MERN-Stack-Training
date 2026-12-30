 
    let a =4 , b=5;
    let LHS = (a+b)**3;
    let RHS = a**3 + b**3 + (3*(a**2)*b) + (3*a*(b**2));
    let ans = LHS === RHS ? "VERIFIED" : "NOT VERIFIED";
    console.log(LHS);
    console.log(RHS);
    console.log(ans);