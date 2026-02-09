const title = document.getElementById("title");
const nameInput = document.getElementById("nameInput");
const ageInput = document.getElementById("ageInput");
const output = document.getElementById("output");

const description = document.querySelector(".description");
const button =document.querySelector("#btnClick");


button.addEventListener("click", function(event){
    event.preventDefault(); // Prevent the form from submitting and refreshing the page
    button.textContent ="Submitted!";

    let name = nameInput.value;
    let age = Number(ageInput.value);

    output.innerHTML ="<p style='color: blue; font-size: 18px;'>Button is clicked!</p>";

    if(age >=18){
        output.innerHTML += `<p style='color: green; font-size: 18px;'>Welcome, ${name}! You are an adult.</p>`;
    }
    else{
        output.innerHTML += `<p style='color: red; font-size: 18px;'>Sorry, ${name}. You are not an adult yet.</p>`;
    }

    if(age === 18){
        output.innerHTML += `<p style='color: green; font-size: 18px;'>Welcome, ${name}! You are an adult.(STRICT)</p>`;
    }
    else{
        output.innerHTML += `<p style='color: red; font-size: 18px;'>Sorry, ${name}. You are not an adult yet.(STRICT)</p>`;
    }

    if (name != ""){
        output.innerHTML += '<p style ="color: purple; font-size: 18px;">Hello, ' + name +" I am " + age +'!</p>';

    }
    else{
        output.innerHTML += '<p style ="color: orange; font-size: 18px;">Please enter your name.</p>';
    }
});     