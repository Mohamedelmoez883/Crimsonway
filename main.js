// document.addEventListener("DOMContentLoaded", function() {
//     alert("succsefull");
    
//     var toggle = document.getElementById("themeToggle");
    
//     if (toggle) {
//         alert("!");
//         toggle.addEventListener("change", function() {
//             alert("!");
//         });
//     } else {
//         alert("");
//     }
// });



function goToDonor(name, email, location, blood, phone) {
    window.location.href = `donor.html?name=${encodeURIComponent(name)}&email=${email}&location=${location}&blood=${blood}&phone=${phone}`;
}






/*<<<<<<<<<<<<<<<< Dark mode setting >>>>>>>>>>>>>>>>>>*/
document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.getElementById("themeToggle");
    
    
    if (!toggle) return;
    
    
    toggle.addEventListener("change", () => {
        document.body.classList.toggle("dark");
        
        
        if (document.body.classList.contains("dark")) {
            localStorage.setItem("theme", "dark");
        } else {
            localStorage.setItem("theme", "light");
        }
    });
    
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
        toggle.checked = true; 
    }
});



/*<<<<<<<<<<<<<<<< Local storage for Dark mode setting >>>>>>>>>>>>>>>>>>*/
document.addEventListener("DOMContentLoaded", () => {

    const toggle = document.getElementById("themeToggle");

    // save the current page setting
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    if (toggle) toggle.checked = true;
}

    // the changes
if (toggle) {
    toggle.addEventListener("change", () => {

    if (toggle.checked) {
        document.body.classList.add("dark");
        localStorage.setItem("theme", "dark");
    } else {
        document.body.classList.remove("dark");
        localStorage.setItem("theme", "light");
}

});
}

});


/*<<<<<<<<<<<<<<<< Search Bar >>>>>>>>>>>>>>>>>>*/
// input 
const searchInput = document.querySelector(".mid-part-nav input");

//donor cards
const cards = document.querySelectorAll(".donor-card");

const totalText = document.querySelector(".title p");

// when there is no result
const noResultsMessage = document.createElement("h2");
noResultsMessage.textContent = "No donors found";
noResultsMessage.style.textAlign = "center";
noResultsMessage.style.marginTop = "40px";
noResultsMessage.style.display = "none";
document.body.appendChild(noResultsMessage);

// when searching
searchInput.addEventListener("input", function () {

    const searchValue = searchInput.value.toLowerCase().trim();
    let visibleCount = 0;

    cards.forEach(card => {

        const name = card.querySelector("h3").textContent.toLowerCase();
        const bloodType = card.querySelector(".blood-type").textContent.toLowerCase();
        const location = card.querySelector(".info span").textContent.toLowerCase();

        if (
            name.includes(searchValue) ||
            bloodType.includes(searchValue) ||
            location.includes(searchValue)
        ) {

            //   layout for the cards
            card.style.display = "";

            // animation 
            setTimeout(() => {
                card.classList.remove("hide");
            }, 10);

            visibleCount++;

        } else {

            // animation 
            card.classList.add("hide");

            // disappear after the animation
            setTimeout(() => {
                card.style.display = "none";
            }, 400);
        }
    });

    // updating results
    totalText.textContent =
        `Browse and connect with blood donors in your area. Total donors: ${visibleCount}`;

    // error message
    if (visibleCount === 0) {
        noResultsMessage.style.display = "block";
    } else {
        noResultsMessage.style.display = "none";
    }
});





            /*<<<<<<<<<<<<<<<< Drop down menu >>>>>>>>>>>>>>>>>>*/
const profile = document.querySelector(".profile");
const menu = document.getElementById("profileMenu");

profile.addEventListener("click", (e) => {
    e.stopPropagation();
    menu.classList.toggle("active");
});

document.addEventListener("click", (e) => {
    if (!profile.contains(e.target)) {
        menu.classList.remove("active");
    }
});


/* ============================= Donor Part =======================*/


// const params = new URLSearchParams(window.location.search);

// if (document.getElementById("name")) {

//     const name = params.get("name");
//     const email = params.get("email");
//     const location = params.get("location");
//     const blood = params.get("blood");
//     const phone = params.get("phone");

//     if(name) document.getElementById("name").innerText = name;
//     if(email) document.getElementById("email").innerText = email;
//     if(location) document.getElementById("location").innerText = location;
//     if(blood) document.getElementById("blood").innerText = blood;
//     if(phone) document.getElementById("phone").innerText = phone;
// }




/*================================================================ */

document.addEventListener("DOMContentLoaded", function () {
    const params = new URLSearchParams(window.location.search);

    if (document.getElementById("name")) {
        const donorName = params.get("name");
        const donorEmail = params.get("email");
        const donorLocation = params.get("location");
        const donorBlood = params.get("blood");
        const donorPhone = params.get("phone");

        console.log("Donor Data:", donorName, donorEmail, donorLocation, donorBlood, donorPhone);

        if(donorName) document.getElementById("name").innerText = donorName;
        if(donorEmail) document.getElementById("email").innerText = donorEmail;
        if(donorLocation) document.getElementById("location").innerText = donorLocation;
        if(donorBlood) document.getElementById("blood").innerText = donorBlood;
        if(donorPhone) document.getElementById("phone").innerText = donorPhone;
    }
});

// if (searchInput) {
//     searchInput.addEventListener("input", function () {

//         const searchValue = searchInput.value.toLowerCase().trim();
//         let visibleCount = 0;

//         cards.forEach(card => {

//             const name = card.querySelector("h3").textContent.toLowerCase();
//             const bloodType = card.querySelector(".blood-type").textContent.toLowerCase();
//             const location = card.querySelector(".info span").textContent.toLowerCase();

//             if (
//                 name.includes(searchValue) ||
//                 bloodType.includes(searchValue) ||
//                 location.includes(searchValue)
//             ) {

//                 card.style.display = "";
//                 setTimeout(() => {
//                     card.classList.remove("hide");
//                 }, 10);

//                 visibleCount++;

//             } else {

//                 card.classList.add("hide");

//                 setTimeout(() => {
//                     card.style.display = "none";
//                 }, 400);
//             }
//         });

//         totalText.textContent =
//             `Browse and connect with blood donors in your area. Total donors: ${visibleCount}`;

//         if (visibleCount === 0) {
//             noResultsMessage.style.display = "block";
//         } else {
//             noResultsMessage.style.display = "none";
//         }
//     });
// }
// console.log("Name:", donorName);
// console.log("Email:", donorEmail);
// console.log("Location:", donorLocation);
// console.log("Blood:", donorBlood);
// console.log("Phone:", donorPhone);