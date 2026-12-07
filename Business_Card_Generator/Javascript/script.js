/* ==================================
   CARDCRAFT JAVASCRIPT
   ================================== */

// FORM SUBMISSION AND VALIDATION

document.addEventListener("DOMContentLoaded", function () {
    document.addEventListener("DOMContentLoaded", function () {

    // Set previously selected template in form

    const templateDropdown = document.getElementById("template");

    if (templateDropdown) {
        try {
            const savedData = JSON.parse(
                localStorage.getItem("businessCardData") || "{}"
            );

            if (savedData.template) {
                templateDropdown.value = savedData.template;
            }
        } catch (error) {
            console.log("No saved template found.");
        }
    }

    const form = document.getElementById("cardForm");

    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();

            // Yahan aapka baaki purana form validation code rahega

        });
    }

    // Yahan baaki purana JavaScript code rahega
});

    const form = document.getElementById("cardForm");

    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const job = document.getElementById("job").value.trim();
            const email = document.getElementById("email").value.trim();
            const phone = document.getElementById("phone").value.trim();
            const website = document.getElementById("website").value.trim();
            const address = document.getElementById("address").value.trim();
            const tagline = document.getElementById("tagline").value.trim();
            const template = document.getElementById("template").value;

            const message = document.getElementById("formMessage");

            // Validation
            if (!name || !job || !email || !phone) {
                message.textContent = "Please fill in all required fields.";
                message.style.color = "red";
                return;
            }

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {
                message.textContent = "Please enter a valid email address.";
                message.style.color = "red";
                return;
            }

            const phonePattern = /^[0-9+\-\s()]{7,20}$/;

            if (!phonePattern.test(phone)) {
                message.textContent = "Please enter a valid phone number.";
                message.style.color = "red";
                return;
            }

            // Store data
            const cardData = {
                name: name,
                job: job,
                email: email,
                phone: phone,
                website: website,
                address: address,
                tagline: tagline,
                template: template
            };

            try {
                localStorage.setItem(
                    "businessCardData",
                    JSON.stringify(cardData)
                );

                message.textContent =
                    "Card generated successfully! Open the Preview page.";
                message.style.color = "green";

                // Redirect to preview
                setTimeout(function () {
                    window.location.href = "preview.html";
                }, 700);

            } catch (error) {
                message.textContent =
                    "Unable to save card data in this browser.";
                message.style.color = "red";
            }
        });
    }

    // LOAD PREVIEW DATA
    displayPreview();
});


// TEMPLATE SELECTION

function selectTemplate(templateName) {

    try {
        const oldData = JSON.parse(
            localStorage.getItem("businessCardData") || "{}"
        );

        oldData.template = templateName;

        localStorage.setItem(
            "businessCardData",
            JSON.stringify(oldData)
        );

        alert(templateName + " template selected!");

        window.location.href = "create.html";

    } catch (error) {
        alert("Unable to select template.");
    }
}


// DISPLAY PREVIEW

function displayPreview() {

    const card = document.getElementById("businessCard");

    if (!card) return;

    let data;

    try {
        data = JSON.parse(
            localStorage.getItem("businessCardData") || "{}"
        );
    } catch (error) {
        data = {};
    }

    document.getElementById("previewName").textContent =
        data.name || "Your Name";

    document.getElementById("previewJob").textContent =
        data.job || "Your Profession";

    document.getElementById("previewEmail").textContent =
        data.email || "Email";

    document.getElementById("previewPhone").textContent =
        data.phone || "Phone";

    document.getElementById("previewWebsite").textContent =
        data.website || "Website";

    document.getElementById("previewAddress").textContent =
        data.address || "";

    document.getElementById("previewTagline").textContent =
        data.tagline || "";

    // Change template using DOM
    card.classList.remove("classic", "modern", "creative");

    const chosenTemplate = data.template || "classic";

    card.classList.add(chosenTemplate);
}


// PRINT

function printCard() {
    window.print();
}


// RESET

function clearCard() {

    const confirmReset = confirm(
        "Are you sure you want to clear your business card?"
    );

    if (confirmReset) {
        localStorage.removeItem("businessCardData");
        alert("Card data cleared.");
        window.location.href = "create.html";
    }
}


// LOAD XML DATA

function loadXML() {

    fetch("xml/templates.xml")
        .then(function (response) {
            if (!response.ok) {
                throw new Error("XML file could not be loaded.");
            }

            return response.text();
        })
        .then(function (xmlText) {

            const parser = new DOMParser();
            const xml = parser.parseFromString(
                xmlText,
                "application/xml"
            );

            // Check XML parser errors
            if (xml.querySelector("parsererror")) {
                throw new Error("Invalid XML structure.");
            }

            const templates = xml.getElementsByTagName("template");
            const container = document.getElementById("xmlData");

            container.innerHTML = "";

            for (let i = 0; i < templates.length; i++) {

                const name = templates[i]
                    .getElementsByTagName("name")[0]
                    .textContent;

                const description = templates[i]
                    .getElementsByTagName("description")[0]
                    .textContent;

                const color = templates[i]
                    .getElementsByTagName("color")[0]
                    .textContent;

                const article = document.createElement("article");

                const heading = document.createElement("h3");
                heading.textContent = name;

                const detail = document.createElement("p");
                detail.textContent = description;

                const colorText = document.createElement("p");
                colorText.textContent = "Color: " + color;

                article.appendChild(heading);
                article.appendChild(detail);
                article.appendChild(colorText);

                container.appendChild(article);
            }

        })
        .catch(function (error) {
            const container = document.getElementById("xmlData");

            if (container) {
                container.textContent =
                    "XML Error: " + error.message;
            }
        });
}