/*
Project 4: Async JS, Web APIs, Debugging, and Best Practices

Bugs fixed:
- Added better validation for empty fields and age values.
- Improved remove button behavior by avoiding inline onclick.
- Added error handling for the API request.

Refactors performed:
- Broke larger tasks into smaller functions.
- Used clearer variable names.
- Reduced unnecessary repeated code.

Creative enhancement:
- Added an external API call that displays a random cat fact.
*/

// Array stores profile objects
let profiles = [];

// This function creates the profile object if the required values are correct
function createProfile(name, age, city) {
    if (name === "" || age === "" || city === "") {
        return null;
    }

    if (Number(age) <= 0) {
        return null;
    }

    let profile = {
        name: name,
        age: age,
        city: city
    };

    return profile;
}

// This function adds a profile object to the profiles array
function addProfile(profile) {
    if (profile !== null) {
        profiles.push(profile);
        return true;
    }

    return false;
}

// This function removes a profile from the array and updates the page
function removeProfile(index) {
    profiles.splice(index, 1);
    renderProfiles();
}

// This function displays all profiles stored in the array onto the page
function renderProfiles() {
    const profileList = document.getElementById("profileList");

    profileList.innerHTML = "";

    for (let i = 0; i < profiles.length; i++) {
        const profileCard = document.createElement("div");
        profileCard.classList.add("profile-card");

        profileCard.innerHTML = `
            <h3>Profile ${i + 1}</h3>
            <p><strong>Name:</strong> ${profiles[i].name}</p>
            <p><strong>Age:</strong> ${profiles[i].age}</p>
            <p><strong>City:</strong> ${profiles[i].city}</p>
        `;

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.classList.add("removeBtn");

        removeButton.addEventListener("click", function() {
            removeProfile(i);
        });

        profileCard.appendChild(removeButton);
        profileList.appendChild(profileCard);
    }
}

// This function shows success or error messages to the user
function showMessage(text, color) {
    const message = document.getElementById("message");
    message.textContent = text;
    message.style.color = color;
}

// This function gets a random cat fact from an external API
async function fetchRandomFact() {
    const apiOutput = document.getElementById("apiOutput");

    try {
        const response = await fetch("https://catfact.ninja/fact");

        if (!response.ok) {
            throw new Error("API request failed.");
        }

        const data = await response.json();
        apiOutput.textContent = data.fact;
    } catch (error) {
        apiOutput.textContent = "Could not load a random fact right now.";
        console.error("Fetch error:", error);
    }
}

// This event listener runs when the form is submitted
document.getElementById("profileForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const age = document.getElementById("age").value.trim();
    const city = document.getElementById("city").value.trim();

    const newProfile = createProfile(name, age, city);

    if (addProfile(newProfile)) {
        showMessage("Profile added successfully.", "#90EE90");
        renderProfiles();
        document.getElementById("profileForm").reset();
    } else {
        showMessage("Please fill in all fields correctly. Age must be greater than 0.", "#ff8080");
    }
});

// Starting profile from Project 2
let p1 = createProfile("Nitya", 18, "Virginia");
addProfile(p1);

// Render profiles and load API data when the page first loads
renderProfiles();
fetchRandomFact();