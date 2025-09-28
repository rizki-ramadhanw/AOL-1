const submitBtn = document.querySelector('.submit-btn')

function validateForm() {

    let fullname = document.getElementById("fullname")
    let email = document.getElementById("email")
    let dob = document.getElementById("dob")
    let gendermale = document.getElementById("gender-male")
    let genderfemale = document.getElementById("gender-female")
    let tnc = document.getElementById("tnc")
    
    if (fullname.value == '') {
        alert("Please enter your full name")
    }

    if (email.value == '') {
        alert("Please enter your email address")
    }

    if (dob.value == '') {
        alert("Please enter your date of birth")
    }

    if (!gendermale.checked && !genderfemale.checked) {
        alert("Please choose your gender")
    }

    if (!tnc.checked) {
        alert("Please agree to the terms and conditions")
    }
}

submitBtn.addEventListener('click', validateForm)