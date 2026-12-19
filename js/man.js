// ==========================================
// 1. DOM ELEMENTS
// ==========================================

// Modal & Container
var contactModal = document.getElementById("contactModal");
var allContactsCard = document.getElementById("allContactsCard");

// Action Buttons
var btnOpenModal = document.getElementById("btnOpenModal");
var btnCloseModal = document.getElementById("btnCloseModal");
var btnCancel = document.getElementById("btnCancel");
var btnSave = document.getElementById("btn-save");

// Form Inputs
var contactNameInput = document.getElementById("contactName");
var contactPhoneInput = document.getElementById("contactPhone");
var contactEmailInput = document.getElementById("contactEmail");
var contactAddressInput = document.getElementById("contactAddress");
var contactGroupInput = document.getElementById("contactGroup");
var contactNotesInput = document.getElementById("contactNotes");
var favoriteInput = document.getElementById("favorite");
var emergencyInput = document.getElementById("emergency");


// ==========================================
// 2. DATA & INITIALIZATION
// ==========================================

var contactList = [];
var contactData = localStorage.getItem("contactData");

// Load saved contacts from localStorage when the page loads
if (contactData) {
  contactList = JSON.parse(contactData);
  displayContacts();
}


// ==========================================
// 3. EVENT LISTENERS (MODAL CONTROLS)
// ==========================================

// Open modal
btnOpenModal.addEventListener("click", function () {
  contactModal.classList.remove("d-none");
});

// Close modal (X button)
btnCloseModal.addEventListener("click", function () {
  contactModal.classList.add("d-none");
});

// Close modal (Cancel button)
btnCancel.addEventListener("click", function () {
  contactModal.classList.add("d-none");
});

// Close modal (Save button)
btnSave.addEventListener("click", function () {
  contactModal.classList.add("d-none");
});


// ==========================================
// 4. CORE FUNCTIONS
// ==========================================

// Create a new contact object, save it, and refresh the UI
function addContact() {
  var contactObject = {
    name: contactNameInput.value,
    phone: contactPhoneInput.value,
    email: contactEmailInput.value,
    address: contactAddressInput.value,
    group: contactGroupInput.value,
    notes: contactNotesInput.value,
    image: "images/image.png",
    favorite: favoriteInput.checked,
    emergency: emergencyInput.checked,
  };

  contactList.push(contactObject);
  localStorage.setItem("contactData", JSON.stringify(contactList));

  displayContacts();
  clear();
}

// Render all contacts from contactList into the DOM
function displayContacts() {
  var box = "";

  for (var i = 0; i < contactList.length; i++) {
    box += `
    <div class="col-md-6 col-lg-4">
      <div class="contact-card">

        <!-- Card Header: Avatar, Name & Phone -->
        <div class="contact-card-header d-flex align-items-center gap-3">
          <div class="contact-avatar">
            <img src="${contactList[i].image}" alt="${contactList[i].name}">
            ${contactList[i].favorite ? `<span class="avatar-favorite"><i class="fa-solid fa-star"></i></span>` : ""}
          </div>

          <div>
            <h5 class="contact-name">${contactList[i].name}</h5>
            <div class="contact-phone">
              <span class="info-icon phone-icon">
                <i class="fa-solid fa-phone"></i>
              </span>
              <span>${contactList[i].phone}</span>
            </div>
          </div>
        </div>

        <!-- Card Body: Email, Address & Group -->
        <div class="contact-info">
          <div class="info-item">
            <span class="info-icon email-icon">
              <i class="fa-solid fa-envelope"></i>
            </span>
            <span>${contactList[i].email}</span>
          </div>

          <div class="info-item">
            <span class="info-icon address-icon">
              <i class="fa-solid fa-location-dot"></i>
            </span>
            <span>${contactList[i].address}</span>
          </div>

          <div class="contact-group">
            ${contactList[i].group}
          </div>
        </div>

        <!-- Card Footer: Quick Actions -->
        <div class="contact-card-footer d-flex justify-content-between align-items-center">
          
          <!-- Call & Mail -->
          <div class="d-flex gap-2">
            <button class="action-btn call-btn">
              <i class="fa-solid fa-phone"></i>
            </button>
            <button class="action-btn mail-btn">
              <i class="fa-solid fa-envelope"></i>
            </button>
          </div>

          <!-- Favorite, Emergency, Edit & Delete -->
          <div class="d-flex align-items-center gap-3">
            <button class="action-btn favorite-btn">
              <i class="fa-solid fa-star"></i>
            </button>
            <button class="icon-action">
              <i class="fa-regular fa-heart"></i>
            </button>
            <button class="icon-action">
              <i class="fa-solid fa-pen"></i>
            </button>
            <button class="icon-action delete-btn">
              <i class="fa-solid fa-trash"></i>
            </button>
          </div>

        </div>

      </div>
    </div>`;
  }

  allContactsCard.innerHTML = box;
}

// Reset all modal form inputs back to empty/unchecked
function clear() {
  contactNameInput.value = "";
  contactPhoneInput.value = "";
  contactEmailInput.value = "";
  contactAddressInput.value = "";
  contactGroupInput.value = "";
  contactNotesInput.value = "";

  favoriteInput.checked = false;
  emergencyInput.checked = false;
}
