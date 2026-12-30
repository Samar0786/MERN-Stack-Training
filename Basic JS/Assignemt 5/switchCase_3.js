	
    let a = 19 , b =6 ;
    let rem = a%b;

	switch(rem){
		case 0:
		  console.log("Remainder is large"); 
		  break;
		case 1:
		  console.log("Remainder is small");
		  break;
		case 2:
		  console.log("Remainder is large");
		  break;
		default:
		  console.log("Remainder is too large");
		  break;
	}