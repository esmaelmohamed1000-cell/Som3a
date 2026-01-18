'use strict'

// Menu Pages
const cartNumber = document.getElementById('cartCount')
let count = 0;

function addToCart() {
    count++;
    cartNumber.innerHTML = count;
}

// Order Page
const form = document.getElementById('dataForm')
const pay = document.getElementById('payment')
let checkData = false
let formData
let firstName
let payMethond
try{
    form.addEventListener('submit', event => {
        if (!form.checkValidity()) {
            event.preventDefault()
            event.stopPropagation()
        }
        else{
            alert("Data is Saved !\n\nYou Can Order Now")
            event.preventDefault()
            formData = new FormData(form);
            firstName = formData.get('fname')
            payMethond = formData.get('Payment-method')
            pay.innerHTML = payMethond
            checkData = true
        }

        form.classList.add('was-validated')
    }, false)
}
catch{
    console.log("No Form")
}

function order(){
    if(checkData === true){
        alert(`Thank You mister ${firstName} !\n\nYour Order is on the way`)
    }
    else{
        alert(`Enter Your Data First !!`)
    }
}

function deleteCard(button) {
    button.parentElement.parentElement.parentElement.remove();
}