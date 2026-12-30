let userName  = "akash";
let password = "akash@123";

let providedUsername = "akash";
let providedPassword = "aksh@123";

let access = providedPassword === userName && providedPassword === password;

if(access){
    console.log("Login Successfully");
}else{
    console.log("Invalid username or password");
}
