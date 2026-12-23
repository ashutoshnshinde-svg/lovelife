
function searchProfiles() {
    const gender = document.getElementById("gender").value;
    const city = document.getElementById("city").value.toLowerCase();
    const age = document.getElementById("age").value;

    const profiles = document.querySelectorAll(".profile-card");

    profiles.forEach(profile => {
        const pGender = profile.dataset.gender;
        const pCity = profile.dataset.city.toLowerCase();
        const pAge = Number(profile.dataset.age);

        let ageMatch = true;

        if (age) {
            const [min, max] = age.split("-").map(Number);
            ageMatch = pAge >= min && pAge <= max;
        }

        const genderMatch = !gender || gender === pGender;
        const cityMatch = !city || pCity.includes(city);

        profile.style.display =
            genderMatch && cityMatch && ageMatch ? "block" : "none";
    });
}

function viewProfile(name) {
    alert("You selected " + name + "'s profile!");
}

function showLogin() {
    const email = prompt("Enter your email:");
    if (email) {
        alert("Login feature requires backend integration.");
    }
}

function showRegister() {
    alert("Registration feature coming soon!");
}

