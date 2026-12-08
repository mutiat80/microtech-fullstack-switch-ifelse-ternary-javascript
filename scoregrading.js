//switch case for grading system
 let score  = 100;

  let score_A = 75;
   let score_B = 60;
    let score_C = 50;
     let score_D = 45;
      let score_F = 39;

      if (score >= 100 || score < 0) {
    console.log("Invalid score");
}else{
    switch(true){
    case score >=70:
        console.log("you got A: excellent, you are a pro!")
    
    break;
       case score >=60:
        console.log("you got B : GOOD, not bad!")
    
    break;

       case score >=50:
        console.log("you got C: Average, try more!")
    
    break; 
    
    case  score >=45:
        console.log("you got D: pass, try better next time!")
    
    break;
       case  score >=39:
        console.log("you got F: this is a fail, are you here to play!")

    break;
    default:
        console.log(" you have no grade available at this time")

 }
}


//WEATHER APP USING if and else

    let temperature = 17;

if (temperature >= 40){
    console.log("The weather is hot today");
}else if(temperature >= 20){
    console.log("The weatheris moderate today");
    } else if (temperature >= 11 && temperature <= 19) {
    console.log("The weather is cool today");
}else if(temperature <= 10){
    console.log("it is freezzing cold today")
}else{
    console.log("No parameter set for today")
}

//TENARY OPERATOR


temperature = 9;

let weather = temperature >= 30 ? "the weather is hot" : temperature <=10 ? "the weather is  freezing cold" : temperature <=20 ? "the weather is moderate" : "the weather is warm";

console.log(weather);


