const container = document.getElementById("profileContainer");
const searchInput = document.getElementById("search");

function displayProfiles(list) {
    container.innerHTML = "";

    list.forEach(profile => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <img src="${profile.image}">
            <h3>${profile.name}</h3>
            <p>Age: ${profile.age}</p>
            <p>${profile.location}</p>
            <button onclick="bookNow('${profile.name}')">Book Now</button>
        `;

        container.appendChild(card);
    });
}

function bookNow(name) {
    const message = `Hello, I want to book ${name}`;
    const phone = "256759951056"; // CHANGE THIS
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
}

searchInput.addEventListener("input", () => {
    const value = searchInput.value.toLowerCase();

    const filtered = profiles.filter(p =>
        p.name.toLowerCase().includes(value) ||
        p.location.toLowerCase().includes(value)
    );

    displayProfiles(filtered);
});

displayProfiles(profiles);