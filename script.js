// IF Statement Task

let age = prompt("enter the age:");

if(age >= 1 && age <= 12) {
    alert("you are a kid");
}
else if (age >=13 && age <=19 ) {
    alert("you are a teen");
}
else if (age >= 20) {
    alert("you are an adult");
}
else if (age<= 0) {
    alert("invalid");
}