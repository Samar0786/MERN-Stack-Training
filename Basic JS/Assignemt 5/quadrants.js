    let x = 9 , y = -13;
    
    let ball_1 = x >= 0 ? "blue" : "red" ;
    let ball_2 = y >= 0 ? "blue" : "red" ;
    let res ;
    if(ball_1 == "blue" && ball_2 == "blue"){
       res = 1;
    }else if (ball_1 == "red" && ball_2 == "blue"){
      res = 2;
    }else if (ball_1 == "red" && ball_2 == "red"){
      res = 3;
    }else{
      res = 4;
    }
    
    console.log(res);