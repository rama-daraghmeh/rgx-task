const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", function (event) {

  event.preventDefault();

  clearErrors();

  const firstName = document.getElementById("firstName").value.trim();
  const lastName = document.getElementById("lastName").value.trim();
  const birthDate = document.getElementById("birthDate").value;
  const email = document.getElementById("email").value.trim();
  const confirmEmail = document.getElementById("confirmEmail").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword =
    document.getElementById("confirmPassword").value;
  const mobile = document.getElementById("mobile").value.trim();

  let isValid = true;

  const nameRegex = /^[A-Za-z]+$/;

  const emailRegex =
    /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

  const mobileRegex = /^\d{10}$/;

  const capitalLetterRegex = /^[A-Z]/;
  const twoNumbersRegex = /(?:.*\d){2,}/;
  const specialCharacterRegex = /[!@#$%^&*(),.?":{}|<>_\-+=]/;


  if (firstName === "") {

    showError(
      "firstNameError",
      "First name is required"
    );

    isValid = false;

  } else if (!nameRegex.test(firstName)) {

    showError(
      "firstNameError",
      "First name must contain letters only"
    );

    isValid = false;
  }


  if (lastName === "") {

    showError(
      "lastNameError",
      "Last name is required"
    );

    isValid = false;

  } else if (!nameRegex.test(lastName)) {

    showError(
      "lastNameError",
      "Last name must contain letters only"
    );

    isValid = false;
  }


  if (birthDate === "") {

    showError(
      "birthDateError",
      "Birth date is required"
    );

    isValid = false;

  } else {

    const selectedDate = new Date(birthDate);
    const today = new Date();

    selectedDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    if (selectedDate >= today) {

      showError(
        "birthDateError",
        "Birth date must be before today"
      );

      isValid = false;
    }
  }


  try {

    if (email === "") {
      throw new Error("Email is required");
    }

    if (!emailRegex.test(email)) {
      throw new Error("Email structure is incorrect");
    }

  } catch (error) {

    showError(
      "emailError",
      error.message
    );

    isValid = false;
  }


  if (confirmEmail === "") {

    showError(
      "confirmEmailError",
      "Please confirm your email"
    );

    isValid = false;

  } else if (email !== confirmEmail) {

    showError(
      "confirmEmailError",
      "Emails do not match"
    );

    isValid = false;
  }


  if (password === "") {

    showError(
      "passwordError",
      "Password is required"
    );

    isValid = false;

  } else {

    const passwordErrors = [];

    if (password.length < 8 || password.length > 32) {

      passwordErrors.push(
        "Password must be between 8 and 32 characters"
      );
    }

    if (!capitalLetterRegex.test(password)) {

      passwordErrors.push(
        "Password must start with a capital letter"
      );
    }

    if (!twoNumbersRegex.test(password)) {

      passwordErrors.push(
        "Password must contain at least two numbers"
      );
    }

    if (!specialCharacterRegex.test(password)) {

      passwordErrors.push(
        "Password must contain at least one special character"
      );
    }

    if (passwordErrors.length > 0) {

      showError(
        "passwordError",
        passwordErrors.join(". ")
      );

      isValid = false;
    }
  }


  if (confirmPassword === "") {

    showError(
      "confirmPasswordError",
      "Please confirm your password"
    );

    isValid = false;

  } else if (password !== confirmPassword) {

    showError(
      "confirmPasswordError",
      "Passwords do not match"
    );

    isValid = false;
  }


  if (mobile === "") {

    showError(
      "mobileError",
      "Mobile number is required"
    );

    isValid = false;

  } else if (!mobileRegex.test(mobile)) {

    showError(
      "mobileError",
      "Mobile number must contain exactly 10 numbers"
    );

    isValid = false;
  }


  if (isValid === true) {

    const user = {
      firstName: firstName,
      lastName: lastName,
      birthDate: birthDate,
      email: email,
      password: password,
      mobile: mobile
    };

    localStorage.setItem(
      "user",
      JSON.stringify(user)
    );

    document.getElementById("successMessage").textContent =
      "Registration successful";

    registerForm.reset();

    setTimeout(function () {
      window.location.href = "login.html";
    }, 1500);
  }

});


function showError(elementId, message) {

  document.getElementById(elementId).textContent =
    message;
}


function clearErrors() {

  const errorElements =
    document.querySelectorAll(".error");

  errorElements.forEach(function (element) {
    element.textContent = "";
  });

  document.getElementById("successMessage").textContent =
    "";
}