let h1= 5 , h2 = 4 , v1 = 1 , v2 = 6;

  if(h1 > h2){
    if(v1>v2){
      console.log(false);
    }else{
        let rel_height = h1-h2;
        let rel = v2-v1;
        if(rel_height%rel == 0){
            console.log(true);
        }else{
            console.log(false);
        }
    }
  }else{
    if(v2 > v2){
      console.log(false);
    }else{
        let rel_height = h2-h1;
        let rel = v1-v1;
        if(rel_height%rel == 0){
            console.log(true);
        }else{
            console.log(false);
        }
    }
  }