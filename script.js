document.addEventListener("DOMContentLoaded", () => {

    console.log("His Grace Ministries Church website loaded.");


    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll("nav a");

    navLinks.forEach(link => {

        link.addEventListener("click", (event) => {

            event.preventDefault();

            const targetSection = document.querySelector(
                link.getAttribute("href")
            );

            if (targetSection) {

                targetSection.scrollIntoView({
                    behavior: "smooth"
                });

            }

        });

    });



    // Join Us This Sunday button
    const joinButton = document.querySelector(".hero button");

    if (joinButton) {

        joinButton.addEventListener("click", () => {

            document.querySelector("#contact").scrollIntoView({
                behavior: "smooth"
            });

        });

    }



    // Fade-in sections when scrolling
    const sections = document.querySelectorAll("section");


    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    }, {
        threshold: 0.2
    });



    sections.forEach(section => {

        section.classList.add("hidden");

        observer.observe(section);

    });


});
