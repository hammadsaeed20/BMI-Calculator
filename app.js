let weight = +prompt("Enter your weight in kilograms:");
let height = +prompt("Enter your height in meters:");
let formula = weight / height * height
alert("Your BMI IS " + formula);

if(weight >= 50 && weight <= 70  && height >= 5.7 && height <= 6){
      console.log("Your Fit")
}else{
      console.log("Your Not Fit")
}
