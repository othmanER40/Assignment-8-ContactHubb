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
var btnUpdate = document.getElementById('btn-update');

// Form Inputs
var contactNameInput = document.getElementById("contactName");
var contactPhoneInput = document.getElementById("contactPhone");
var contactEmailInput = document.getElementById("contactEmail");
var contactAddressInput = document.getElementById("contactAddress");
var contactGroupInput = document.getElementById("contactGroup");
var contactNotesInput = document.getElementById("contactNotes");
var favoriteInput = document.getElementById("favorite");
var emergencyInput = document.getElementById("emergency");
var imageInput = document.getElementById('contactImage')
var searchInput = document.getElementById('searchInput');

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
function check(){
    if(contactList.length !=0){
        document.querySelector('.empty-state').classList.add('d-none')
    }
}
// Create a new contact object, save it, and refresh the UI
function addContact() {
  var contactObject = {
    name: contactNameInput.value,
    phone: contactPhoneInput.value,
    email: contactEmailInput.value,
    address: contactAddressInput.value,
    group: contactGroupInput.value,
    notes: contactNotesInput.value,
    image: imageInput.files[0] ? "./images/" + imageInput.files[0].name : "./images/image.png",    favorite: favoriteInput.checked,
    emergency: emergencyInput.checked,
  };

  contactList.push(contactObject);
  localStorage.setItem("contactData", JSON.stringify(contactList));

  displayContacts();
  clear();
  console.log("Selected file:", imageInput.files[0]);
console.log("Saved path:", contactObject.image);

}

// Render all contacts from contactList into the DOM
function displayContacts() {
  var box = "";

  for (var i = 0; i < contactList.length; i++) {
    box += `
<div class="col-12 col-md-6">
  <div class="contact-card h-100 d-flex flex-column justify-content-between">

    <div>
      <!-- Card Header: Avatar, Name & Phone -->
      <div class="contact-card-header d-flex align-items-center gap-3 mb-3">
        <div class="contact-avatar position-relative flex-shrink-0">
          <img src="${contactList[i].image}" alt="${contactList[i].name}">
          ${contactList[i].favorite ? `<span class="avatar-badge badge-fav"><i class="fa-solid fa-star"></i></span>` : ""}
          ${contactList[i].emergency ? `<span class="avatar-badge badge-emg"><i class="fa-solid fa-heart-pulse"></i></span>` : ""}
        </div>

        <div class="overflow-hidden">
          <h5 class="contact-name text-truncate mb-1">${contactList[i].name}</h5>
          <div class="contact-phone d-flex align-items-center gap-2">
            <span class="info-icon phone-icon">
              <i class="fa-solid fa-phone"></i>
            </span>
            <span class="text-truncate">${contactList[i].phone}</span>
          </div>
        </div>
      </div>

      <!-- Card Body: Email, Address & Group -->
      <div class="contact-info d-flex flex-column gap-2 mb-3">
        ${contactList[i].email ? `
        <div class="info-item d-flex align-items-center gap-2">
          <span class="info-icon email-icon">
            <i class="fa-solid fa-envelope"></i>
          </span>
          <span class="text-truncate">${contactList[i].email}</span>
        </div>` : ""}

        ${contactList[i].address ? `
        <div class="info-item d-flex align-items-center gap-2">
          <span class="info-icon address-icon">
            <i class="fa-solid fa-location-dot"></i>
          </span>
          <span class="text-truncate">${contactList[i].address}</span>
        </div>` : ""}

        ${contactList[i].group ? `
        <div class="mt-1">
          <span class="contact-group">${contactList[i].group}</span>
        </div>` : ""}
      </div>
    </div>

    <!-- Card Footer: Quick Actions -->
    <div class="contact-card-footer d-flex justify-content-between align-items-center pt-3">
      
      <!-- Call & Mail -->
      <div class="d-flex gap-2">
        <a href="tel:${contactList[i].phone}" class="action-btn call-btn" title="Call">
          <i class="fa-solid fa-phone"></i>
        </a>
        ${contactList[i].email ? `
        <a href="mailto:${contactList[i].email}" class="action-btn mail-btn" title="Email">
          <i class="fa-solid fa-envelope"></i>
        </a>` : ""}
      </div>

      <!-- Favorite, Emergency, Edit & Delete -->
      <div class="d-flex align-items-center gap-1">
        <button type="button" class="icon-action ${contactList[i].favorite ? "active-fav" : ""}" title="Favorite">
          <i class="fa-${contactList[i].favorite ? "solid" : "regular"} fa-star"></i>
        </button>
        <button type="button" class="icon-action ${contactList[i].emergency ? "active-emg" : ""}" title="Emergency">
          <i class="fa-${contactList[i].emergency ? "solid" : "regular"} fa-heart"></i>
        </button>
        <button type="button" onclick="toUpdate(${i})" class="icon-action edit-btn" title="Edit">
          <i class="fa-solid fa-pen"></i>
        </button>
        <button type="button" onclick="deleteContact(${i})" class="icon-action delete-btn" title="Delete">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>

    </div>

  </div>
</div>`;

  }

  allContactsCard.innerHTML = box;
  check()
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

// delete Contact
function deleteContact(index){
    contactList.splice(index,1)
    displayContacts()
    localStorage.setItem('contactData',JSON.stringify(contactList))

}
var updatedIndex = 0
// prepearing the update
function toUpdate(index) {
    updatedIndex = index
    contactModal.classList.remove("d-none");

    contactNameInput.value = contactList[index].name;
    contactPhoneInput.value = contactList[index].phone;
    contactEmailInput.value = contactList[index].email;
    contactAddressInput.value = contactList[index].address;
    contactGroupInput.value = contactList[index].group;
    contactNotesInput.value = contactList[index].notes;

    favoriteInput.checked = contactList[index].favorite;
    emergencyInput.checked = contactList[index].emergency;
    btnUpdate.classList.remove('d-none')
    btnSave.classList.add('d-none')
    console.log(index)
}
function updateContact(){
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
  contactList.splice(updatedIndex,1,contactObject)
  btnUpdate.addEventListener("click", function () {
  contactModal.classList.add("d-none");
  displayContacts()
  clear()
  localStorage.setItem('contactData',JSON.stringify(contactList))
});
}
function searchContact(){
    var userText = searchInput.value.trim().toLowerCase()
    var box = "";

  for (var i = 0; i < contactList.length; i++) {
    var name = contactList[i].name.toLowerCase();
    var phone = contactList[i].phone.toLowerCase();
    var email = contactList[i].email.toLowerCase();

    if (name.includes(userText) || phone.includes(userText) || email.includes(userText))
{
    box += `
<div class="col-12 col-md-6">
  <div class="contact-card h-100 d-flex flex-column justify-content-between">

    <div>
      <!-- Card Header: Avatar, Name & Phone -->
      <div class="contact-card-header d-flex align-items-center gap-3 mb-3">
        <div class="contact-avatar position-relative flex-shrink-0">
          <img src="${contactList[i].image}" alt="${contactList[i].name}">
          ${contactList[i].favorite ? `<span class="avatar-badge badge-fav"><i class="fa-solid fa-star"></i></span>` : ""}
          ${contactList[i].emergency ? `<span class="avatar-badge badge-emg"><i class="fa-solid fa-heart-pulse"></i></span>` : ""}
        </div>

        <div class="overflow-hidden">
          <h5 class="contact-name text-truncate mb-1">${contactList[i].name}</h5>
          <div class="contact-phone d-flex align-items-center gap-2">
            <span class="info-icon phone-icon">
              <i class="fa-solid fa-phone"></i>
            </span>
            <span class="text-truncate">${contactList[i].phone}</span>
          </div>
        </div>
      </div>

      <!-- Card Body: Email, Address & Group -->
      <div class="contact-info d-flex flex-column gap-2 mb-3">
        ${contactList[i].email ? `
        <div class="info-item d-flex align-items-center gap-2">
          <span class="info-icon email-icon">
            <i class="fa-solid fa-envelope"></i>
          </span>
          <span class="text-truncate">${contactList[i].email}</span>
        </div>` : ""}

        ${contactList[i].address ? `
        <div class="info-item d-flex align-items-center gap-2">
          <span class="info-icon address-icon">
            <i class="fa-solid fa-location-dot"></i>
          </span>
          <span class="text-truncate">${contactList[i].address}</span>
        </div>` : ""}

        ${contactList[i].group ? `
        <div class="mt-1">
          <span class="contact-group">${contactList[i].group}</span>
        </div>` : ""}
      </div>
    </div>

    <!-- Card Footer: Quick Actions -->
    <div class="contact-card-footer d-flex justify-content-between align-items-center pt-3">
      
      <!-- Call & Mail -->
      <div class="d-flex gap-2">
        <a href="tel:${contactList[i].phone}" class="action-btn call-btn" title="Call">
          <i class="fa-solid fa-phone"></i>
        </a>
        ${contactList[i].email ? `
        <a href="mailto:${contactList[i].email}" class="action-btn mail-btn" title="Email">
          <i class="fa-solid fa-envelope"></i>
        </a>` : ""}
      </div>

      <!-- Favorite, Emergency, Edit & Delete -->
      <div class="d-flex align-items-center gap-1">
        <button type="button" class="icon-action ${contactList[i].favorite ? "active-fav" : ""}" title="Favorite">
          <i class="fa-${contactList[i].favorite ? "solid" : "regular"} fa-star"></i>
        </button>
        <button type="button" class="icon-action ${contactList[i].emergency ? "active-emg" : ""}" title="Emergency">
          <i class="fa-${contactList[i].emergency ? "solid" : "regular"} fa-heart"></i>
        </button>
        <button type="button" onclick="toUpdate(${i})" class="icon-action edit-btn" title="Edit">
          <i class="fa-solid fa-pen"></i>
        </button>
        <button type="button" onclick="deleteContact(${i})" class="icon-action delete-btn" title="Delete">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>

    </div>

  </div>
</div>`;
        }
  }
  
  allContactsCard.innerHTML = box;
  check()
}