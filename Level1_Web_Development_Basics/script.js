// Button Color Change

function changeColor() {
    const btn = document.getElementById("colorBtn");

    if (btn.style.backgroundColor === "green") {
        btn.style.backgroundColor = "blue";
    } else {
        btn.style.backgroundColor = "green";
    }
}

// Greeting Alert

function greetUser() {
    const hour = new Date().getHours();

    let greeting;

    if(hour < 12){
        greeting = "Good Morning";
    }
    else if(hour < 18){
        greeting = "Good Afternoon";
    }
    else{
        greeting = "Good Evening";
    }

    alert(greeting);
}

// Calculator

function addNumbers() {

    let num1 = document.getElementById("num1").value;
    let num2 = document.getElementById("num2").value;

    if(num1 === "" || num2 === ""){
        alert("Please enter both numbers");
        return;
    }

    let result = Number(num1) + Number(num2);

    document.getElementById("result").innerHTML =
        "Result: " + result;
}