// ============================================
// NIRA - SMART WOMEN SAFETY PLATFORM
// ============================================


// ============================================
// 1. DASHBOARD NAVIGATION
// ============================================

const sidebar = document.getElementById("sidebar");
const menuToggle = document.getElementById("menuToggle");
const sidebarOverlay = document.getElementById("sidebarOverlay");

const navLinks = document.querySelectorAll(".nav-link");

const pageSections = document.querySelectorAll(".page-section");


function navigateToSection(sectionId) {

    // SOS is inside Dashboard, so show Dashboard first
    const isDashboardSOS = sectionId === "sosSection";

    const targetSection = isDashboardSOS
        ? "dashboardSection"
        : sectionId;

    const section = document.getElementById(targetSection);

    if (!section) return;

    // Hide all page sections
    pageSections.forEach(page => {
        page.classList.remove("active");
    });

    // Show selected page
    section.classList.add("active");

    // Update active navigation link
    navLinks.forEach(link => {

        link.classList.toggle(
            "active",
            link.dataset.section === sectionId ||
            (isDashboardSOS && link.dataset.section === "sosSection")
        );

    });

    // Close mobile menu
    closeMobileMenu();

    // Scroll to SOS if selected
    if (isDashboardSOS) {

        setTimeout(() => {

            document.getElementById("sosSection")
                .scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

        }, 100);

    } else {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }

}


// Sidebar navigation
navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navigateToSection(link.dataset.section);

    });

});


// ============================================
// MOBILE SIDEBAR
// ============================================

function openMobileMenu() {

    sidebar.classList.add("open");

    sidebarOverlay.classList.add("show");

    menuToggle.textContent = "✕";

    menuToggle.setAttribute("aria-label", "Close navigation");

}


function closeMobileMenu() {

    sidebar.classList.remove("open");

    sidebarOverlay.classList.remove("show");

    menuToggle.textContent = "☰";

    menuToggle.setAttribute("aria-label", "Open navigation");

}


menuToggle.addEventListener("click", () => {

    if (sidebar.classList.contains("open")) {

        closeMobileMenu();

    } else {

        openMobileMenu();

    }

});


sidebarOverlay.addEventListener("click", closeMobileMenu);


// ============================================
// QUICK ACCESS NAVIGATION
// ============================================

const quickAccessCards = document.querySelectorAll(".action-card");

quickAccessCards.forEach(card => {

    card.addEventListener("click", () => {

        navigateToSection(card.dataset.target);

    });

});


// ============================================
// 2. NIRA SMART SOS SYSTEM
// ============================================

const sosButton = document.getElementById("sosButton");

const sosModal = document.getElementById("sosModal");

const sosMessage = document.getElementById("sosMessage");

const sosCountdown = document.getElementById("sosCountdown");

const confirmSOS = document.getElementById("confirmSOS");

const cancelSOS = document.getElementById("cancelSOS");

let sosTimer = null;

let countdownValue = 5;

let emergencyActivated = false;


// Reset SOS modal
function resetSOS() {

    clearInterval(sosTimer);

    sosTimer = null;

    emergencyActivated = false;

    countdownValue = 5;

    sosCountdown.textContent = "5";

    sosCountdown.style.display = "none";

    confirmSOS.style.display = "block";

    confirmSOS.textContent = "Activate SOS";

    cancelSOS.style.display = "block";

    cancelSOS.textContent = "Cancel Emergency";

    sosMessage.textContent =
        "Do you need emergency assistance?";

    const oldResult = document.getElementById("sosResult");

    if (oldResult) {
        oldResult.remove();
    }

}


// OPEN SOS MODAL

sosButton.addEventListener("click", () => {

    resetSOS();

    sosModal.style.display = "flex";

});


// CONFIRM SOS

confirmSOS.addEventListener("click", () => {

    if (emergencyActivated) return;

    emergencyActivated = true;

    countdownValue = 5;

    confirmSOS.style.display = "none";

    sosCountdown.style.display = "block";

    sosMessage.textContent =
        "Emergency countdown started. Cancel if activated accidentally.";

    sosCountdown.textContent = countdownValue;

    sosTimer = setInterval(() => {

        countdownValue--;

        sosCountdown.textContent = countdownValue;

        if (countdownValue <= 0) {

            clearInterval(sosTimer);

            sosTimer = null;

            prepareEmergencyMessage();

        }

    }, 1000);

});


// CANCEL SOS

cancelSOS.addEventListener("click", () => {

    resetSOS();

    sosModal.style.display = "none";

});


// PREPARE EMERGENCY MESSAGE

function prepareEmergencyMessage() {

    sosMessage.textContent =
        "Emergency message is ready. Review it before sharing.";

    sosCountdown.style.display = "none";

    confirmSOS.style.display = "none";

    cancelSOS.textContent = "Close";

    const oldResult = document.getElementById("sosResult");

    if (oldResult) {
        oldResult.remove();
    }

    const result = document.createElement("div");

    result.id = "sosResult";

    result.className = "sos-result-message";

    result.textContent =
        "Preparing your location and trusted contact details...";

    sosMessage.after(result);

    getEmergencyLocation();

}


// GET CURRENT LOCATION FOR SOS

function getEmergencyLocation() {

    if (!navigator.geolocation) {

        showEmergencyResult(null);

        return;

    }

    navigator.geolocation.getCurrentPosition(

        function(position) {

            const latitude = position.coords.latitude;

            const longitude = position.coords.longitude;

            showEmergencyResult({
                latitude,
                longitude
            });

        },

        function() {

            showEmergencyResult(null);

        },

        {
            enableHighAccuracy: true,
            timeout: 15000,
            maximumAge: 0
        }

    );

}


// PREPARE MESSAGE AND CONTACT DETAILS

function showEmergencyResult(location) {

    const result = document.getElementById("sosResult");

    if (!result) return;

    const contacts = JSON.parse(
        localStorage.getItem("niraContacts") || "[]"
    );

    let message =
        "EMERGENCY ALERT - I need your help. Please contact me.";

    if (location) {

        const mapLink =
            `https://www.google.com/maps?q=${location.latitude},${location.longitude}`;

        message += "\nMy current location: " + mapLink;

    } else {

        message += "\nMy current location is unavailable.";

    }

    const heading = document.createElement("strong");

    heading.textContent = "Emergency message prepared";

    const details = document.createElement("p");

    details.textContent =
        location
        ? "Your current location is attached."
        : "Location unavailable. You can still share an emergency message.";

    const contactInfo = document.createElement("p");

    contactInfo.textContent =
        contacts.length > 0
        ? "Trusted contacts saved: " + contacts.length
        : "No trusted contacts saved.";

    result.replaceChildren(
        heading,
        details,
        contactInfo
    );


    // SMS SHARE OPTION

    if (contacts.length > 0) {

        const shareButton = document.createElement("a");

        shareButton.className = "sos-share-btn";

        shareButton.textContent = "Open SMS";

        const phoneNumbers = contacts
            .map(contact => contact.phone)
            .join(",");

        shareButton.href =
            "sms:" + phoneNumbers +
            "?body=" + encodeURIComponent(message);

        result.appendChild(shareButton);

    } else {

        const warning = document.createElement("p");

        warning.textContent =
            "Add a trusted contact to enable SMS sharing.";

        result.appendChild(warning);

    }

}


// CLOSE MODAL BY CLICKING OUTSIDE

sosModal.addEventListener("click", (event) => {

    if (event.target === sosModal) {

        resetSOS();

        sosModal.style.display = "none";

    }

});


// ============================================
// 3. TRUSTED EMERGENCY CONTACTS
// ============================================

const contactName = document.getElementById("contactName");

const contactPhone = document.getElementById("contactPhone");

const addContactBtn = document.getElementById("addContactBtn");

const contactList = document.getElementById("contactList");

const contactMessage = document.getElementById("contactMessage");


let contacts = [];

try {

    contacts = JSON.parse(
        localStorage.getItem("niraContacts") || "[]"
    );

    if (!Array.isArray(contacts)) {
        contacts = [];
    }

} catch (error) {

    contacts = [];

}


let editingId = null;


// SAVE CONTACTS

function saveContacts() {

    localStorage.setItem(
        "niraContacts",
        JSON.stringify(contacts)
    );

}


// DISPLAY CONTACTS

function displayContacts() {

    contactList.replaceChildren();

    if (contacts.length === 0) {

        const empty = document.createElement("div");

        empty.className = "empty-contacts";

        empty.textContent = "No trusted contacts added yet.";

        contactList.appendChild(empty);

        return;

    }


    contacts.forEach(contact => {

        const item = document.createElement("div");

        item.className = "contact-item";


        const info = document.createElement("div");

        info.className = "contact-info";


        const name = document.createElement("h4");

        name.textContent = contact.name;


        const phone = document.createElement("p");

        phone.textContent = contact.phone;


        info.append(name, phone);


        const actions = document.createElement("div");

        actions.className = "contact-actions";


        const editBtn = document.createElement("button");

        editBtn.className = "edit-btn";

        editBtn.textContent = "Edit";


        editBtn.addEventListener("click", () => {

            editContact(contact.id);

        });


        const deleteBtn = document.createElement("button");

        deleteBtn.className = "delete-btn";

        deleteBtn.textContent = "Delete";


        deleteBtn.addEventListener("click", () => {

            deleteContact(contact.id);

        });


        actions.append(editBtn, deleteBtn);

        item.append(info, actions);

        contactList.appendChild(item);

    });

}


// ADD OR UPDATE CONTACT

addContactBtn.addEventListener("click", () => {

    const name = contactName.value.trim();

    const phone = contactPhone.value.trim();


    if (!name || !phone) {

        contactMessage.textContent =
            "Please enter both name and phone number.";

        return;

    }


    if (!/^\d{10}$/.test(phone)) {

        contactMessage.textContent =
            "Enter a valid 10-digit mobile number.";

        return;

    }


    if (contacts.length >= 5 && editingId === null) {

        contactMessage.textContent =
            "Maximum 5 emergency contacts allowed.";

        return;

    }


    const duplicate = contacts.some(contact =>

        contact.phone === phone &&
        contact.id !== editingId

    );


    if (duplicate) {

        contactMessage.textContent =
            "This phone number already exists.";

        return;

    }


    if (editingId !== null) {

        contacts = contacts.map(contact =>

            contact.id === editingId
                ? { ...contact, name, phone }
                : contact

        );

        contactMessage.textContent =
            "Contact updated successfully!";

    } else {

        contacts.push({

            id: Date.now(),

            name,

            phone

        });

        contactMessage.textContent =
            "Contact added successfully!";

    }


    saveContacts();

    displayContacts();


    contactName.value = "";

    contactPhone.value = "";

    editingId = null;

    addContactBtn.textContent = "+ Add Contact";

});


// EDIT CONTACT

function editContact(id) {

    const contact = contacts.find(item => item.id === id);

    if (!contact) return;


    contactName.value = contact.name;

    contactPhone.value = contact.phone;

    editingId = id;

    addContactBtn.textContent = "Update Contact";

    contactMessage.textContent =
        "Edit the details and click Update Contact.";

    navigateToSection("contactsSection");

}


// DELETE CONTACT

function deleteContact(id) {

    const confirmed = confirm(
        "Are you sure you want to delete this contact?"
    );

    if (!confirmed) return;


    contacts = contacts.filter(
        contact => contact.id !== id
    );

    saveContacts();

    displayContacts();

    contactMessage.textContent =
        "Contact deleted successfully!";

}


// INITIAL DISPLAY

displayContacts();


// ============================================
// 4. GPS LOCATION
// ============================================

const getLocationBtn = document.getElementById("getLocationBtn");

const locationStatus = document.getElementById("locationStatus");

const locationResult = document.getElementById("locationResult");


getLocationBtn.addEventListener("click", () => {

    if (!navigator.geolocation) {

        locationStatus.textContent =
            "Geolocation is not supported by this browser.";

        return;

    }


    locationStatus.textContent =
        "Requesting location permission...";

    getLocationBtn.disabled = true;

    getLocationBtn.textContent = "Loading...";


    navigator.geolocation.getCurrentPosition(

        function(position) {

            const latitude = position.coords.latitude;

            const longitude = position.coords.longitude;


            locationStatus.textContent =
                "Your location was retrieved successfully!";

            locationResult.style.display = "block";

            locationResult.replaceChildren();


            const heading = document.createElement("h3");

            heading.textContent = "Your Current Coordinates";


            const latitudeText = document.createElement("p");

            latitudeText.textContent =
                "Latitude: " + latitude.toFixed(6);


            const longitudeText = document.createElement("p");

            longitudeText.textContent =
                "Longitude: " + longitude.toFixed(6);


            const mapLink = document.createElement("a");

            mapLink.href =
                `https://www.google.com/maps?q=${latitude},${longitude}`;

            mapLink.target = "_blank";

            mapLink.rel = "noopener noreferrer";

            mapLink.textContent = "View Location on Google Maps";


            locationResult.append(
                heading,
                latitudeText,
                longitudeText,
                mapLink
            );


            getLocationBtn.disabled = false;

            getLocationBtn.textContent = "Refresh Location";

        },


        function(error) {

            let message = "Unable to retrieve your location.";


            if (error.code === 1) {

                message =
                    "Location permission was denied. Please allow location access.";

            } else if (error.code === 2) {

                message =
                    "Location information is unavailable.";

            } else if (error.code === 3) {

                message =
                    "Location request timed out. Please try again.";

            }


            locationStatus.textContent = message;

            getLocationBtn.disabled = false;

            getLocationBtn.textContent = "Try Again";

        },


        {
            enableHighAccuracy: true,
            timeout: 15000,
            maximumAge: 0
        }

    );

});


// ============================================
// 5. NIRA AI SAFETY ASSISTANT
// ============================================

const chatInput = document.getElementById("chatInput");

const sendMessageBtn = document.getElementById("sendMessageBtn");

const chatMessages = document.getElementById("chatMessages");

const clearChatBtn = document.getElementById("clearChatBtn");


const NIRA_API_URL = "https://nira-backend-196v.onrender.com/api/chat";

const NIRA_CHAT_STORAGE_KEY = "niraChatHistory";


// ============================================
// ADD CHAT MESSAGE
// ============================================

function addChatMessage(message, type) {

    const messageElement = document.createElement("div");

    messageElement.className = type;

    messageElement.textContent = message;

    chatMessages.appendChild(messageElement);

    chatMessages.scrollTop = chatMessages.scrollHeight;

    saveNiraChatHistory();

}


// ============================================
// SAVE CHAT HISTORY
// ============================================

function saveNiraChatHistory() {

    const messages = Array.from(chatMessages.children)

        .filter(element =>

            element.classList.contains("user-message") ||
            element.classList.contains("bot-message")

        )

        .map(element => ({

            message: element.textContent,

            type: element.classList.contains("user-message")
                ? "user-message"
                : "bot-message"

        }));


    try {

        localStorage.setItem(
            NIRA_CHAT_STORAGE_KEY,
            JSON.stringify(messages)
        );

    } catch (error) {

        console.error("Unable to save chat history:", error);

    }

}


// ============================================
// LOAD CHAT HISTORY
// ============================================

function loadNiraChatHistory() {

    const savedMessages = localStorage.getItem(
        NIRA_CHAT_STORAGE_KEY
    );


    chatMessages.replaceChildren();


    if (!savedMessages) {

        addChatMessage(
            "Hello! 👋 I'm NIRA, your personal safety assistant. How can I help you today?",
            "bot-message"
        );

        return;

    }


    try {

        const messages = JSON.parse(savedMessages);


        if (!Array.isArray(messages) || messages.length === 0) {

            addChatMessage(
                "Hello! 👋 I'm NIRA, your personal safety assistant. How can I help you today?",
                "bot-message"
            );

            return;

        }


        messages.forEach(item => {

            if (

                typeof item.message !== "string" ||

                !["user-message", "bot-message"].includes(item.type)

            ) {

                return;

            }


            const messageElement = document.createElement("div");

            messageElement.className = item.type;

            messageElement.textContent = item.message;

            chatMessages.appendChild(messageElement);

        });


        if (chatMessages.children.length === 0) {

            addChatMessage(
                "Hello! 👋 I'm NIRA, your personal safety assistant. How can I help you today?",
                "bot-message"
            );

        }


        chatMessages.scrollTop = chatMessages.scrollHeight;

    }


    catch (error) {

        console.error("Chat History Error:", error);

        localStorage.removeItem(NIRA_CHAT_STORAGE_KEY);

        addChatMessage(
            "Hello! 👋 I'm NIRA, your personal safety assistant. How can I help you today?",
            "bot-message"
        );

    }

}


// RESTORE CHAT HISTORY

loadNiraChatHistory();


// ============================================
// SEND MESSAGE TO GEMINI AI
// ============================================

async function sendNiraMessage() {

    const question = chatInput.value.trim();


    if (!question || sendMessageBtn.disabled) {

        return;

    }


    // Display user message

    addChatMessage(question, "user-message");

    chatInput.value = "";


    // Typing indicator

    const loadingMessage = document.createElement("div");

    loadingMessage.className = "typing-indicator";


    const dot1 = document.createElement("span");

    const dot2 = document.createElement("span");

    const dot3 = document.createElement("span");


    loadingMessage.append(dot1, dot2, dot3);

    chatMessages.appendChild(loadingMessage);

    chatMessages.scrollTop = chatMessages.scrollHeight;


    sendMessageBtn.disabled = true;


    try {

        const response = await fetch(NIRA_API_URL, {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                message: question

            })

        });


        const data = await response.json();


        if (!response.ok) {

            throw new Error(
                data.detail || "Unable to connect to NIRA AI."
            );

        }


        if (!data.reply) {

            throw new Error(
                "NIRA could not generate a response."
            );

        }


        addChatMessage(data.reply, "bot-message");

    }


    catch (error) {

        console.error("NIRA AI Error:", error);

        addChatMessage(
            "Sorry, I'm temporarily unable to respond. Please try again. If you are in immediate danger in India, call 112.",
            "bot-message"
        );

    }


    finally {

        loadingMessage.remove();

        sendMessageBtn.disabled = false;

        chatInput.focus();

    }

}


// ============================================
// SEND BUTTON
// ============================================

sendMessageBtn.addEventListener("click", sendNiraMessage);


// ============================================
// ENTER KEY
// ============================================

chatInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter" && !event.shiftKey) {

        event.preventDefault();

        sendNiraMessage();

    }

});


// ============================================
// QUICK QUESTIONS
// ============================================

document.querySelectorAll(".suggestion-btn").forEach(button => {

    button.addEventListener("click", () => {

        chatInput.value = button.dataset.question;

        sendNiraMessage();

    });

});


// ============================================
// CLEAR CHAT
// ============================================

clearChatBtn.addEventListener("click", function() {

    const confirmClear = confirm(
        "Are you sure you want to clear your chat history?"
    );


    if (!confirmClear) return;


    chatMessages.replaceChildren();

    localStorage.removeItem(NIRA_CHAT_STORAGE_KEY);


    addChatMessage(
        "Hello! 👋 I'm NIRA, your personal safety assistant. How can I help you today?",
        "bot-message"
    );

});
