
// 1. Select the Explore Event button
const exploreBtn = document.getElementById("exploreBtn");

// 2. Add click event to the button
exploreBtn.addEventListener("click", function() {

    // 3. Display an alert message
    alert("Welcome to TechNova 2027!");

    // 4. Change the heading using DOM manipulation
    document.querySelector("#home h1").textContent =
        "Get Ready for TechNova 2027!";

});


// 5. Select the registration form
const registrationForm =
    document.getElementById("registrationForm");

// 6. Add submit event to the form
registrationForm.addEventListener("submit", function(event) {

    // Prevent page from refreshing
    event.preventDefault();

    // Get values entered by the user
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();

    // Select the message paragraph
    const message = document.getElementById("message");

    // Check if fields are empty
    if (name === "" || email === "") {

        message.textContent = "Please fill in all fields.";
        message.style.color = "red";

    } else {

        // Display success message
        message.textContent =
            "Thank you " + name + "! Your registration is successful.";

        message.style.color = "lightgreen";

        // Clear form fields
        registrationForm.reset();
    }

});
