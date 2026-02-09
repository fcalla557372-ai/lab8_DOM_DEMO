const title = document.getElementById('title')
const nameInput=document.getElementById('nameInput')
const ageInput = document.getElementById("ageInput")
const emailInput = document.getElementById("emailInput")
const output = document.getElementById('output')

const description = document.querySelector('.description')
const button = document.querySelector('#btnClick')

button.addEventListener('click', ()=>{
    button.textContent = 'Clicked!';
    output.innerHTML="<p></p>"
    let name = nameInput.value;
    let age = ageInput.value;
    let email= emailInput.value;

    output.innerHTML=`<h2> Button Clicked </h2>`



    if (age==18){
        output.innerHTML += `<p><br>Hello ${name}, you are now an adult! ${age}. loose equality<p>`;

    }    
    else {
        output.innerHTML += `<p><br>hello ${name}, you are ${age} years old.`;
    }

    if (age===18){
        output.innerHTML += `<p><br>Hello ${name}, Welcome to the adult world ${age}(STRICT).<p>`;

    }    
    else {
        output.innerHTML += `<p><br>hello ${name}, you are are ${age} years old. ` ;
    }

    if (name !== "" && age!=="" && email!="" ){
        output.innerHTML += `<p><br>Hi I am ${name}, i am ${age} and my email is ${email}.<p>`;

    }    
    else {
        output.innerHTML += `<p> <br>Hi,${name}, i am ${age}, and my email is ${email}.`;
    }


});