// Modal
var contactModal = document.getElementById("contactModal");

// Buttons
var btnOpenModal = document.getElementById("btnOpenModal");
var btnCloseModal = document.getElementById("btnCloseModal");
var btnCancel = document.getElementById("btnCancel");
var btnSave = document.getElementById("btn-save");

// Contact Inputs
var contactNameInput = document.getElementById("contactName");
var contactPhoneInput = document.getElementById("contactPhone");
var contactEmailInput = document.getElementById("contactEmail");
var contactAddressInput = document.getElementById("contactAddress");
var contactGroupInput = document.getElementById("contactGroup");
var contactNotesInput = document.getElementById("contactNotes");
var favoriteInput = document.getElementById("favorite");
var emergencyInput = document.getElementById("emergency");
var allContactsCard = document.getElementById('allContactsCard')

var contactList = [];

btnOpenModal.addEventListener("click", function () {
  contactModal.classList.remove("d-none");
});
btnCloseModal.addEventListener("click", function () {
  contactModal.classList.add("d-none");
});
btnCancel.addEventListener("click", function () {
  contactModal.classList.add("d-none");
});
btnSave.addEventListener("click", function () {
  contactModal.classList.add("d-none");
});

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
  displayContacts();
}
function displayContacts() {
  var box = "";
  for (var i = 0; i < contactList.length; i++) {
    box += `
    <div class="col-md-6 col-lg-4">
      <div class="contact-card">
        <div class="contact-card-header d-flex align-items-center gap-3">
          <div class="contact-avatar">
            <img src="${contactList[i].image}" alt="${contactList[i].name}">
            ${contactList[i].favorite ? `<span class="avatar-favorite"><i class="fa-solid fa-star"></i></span>` : ""}
          </div>
          <div>
            <h5 class="contact-name">${contactList[i].name}</h5>
            <div class="contact-phone">
              <span class="info-icon phone-icon"><i class="fa-solid fa-phone"></i></span>
              <span>${contactList[i].phone}</span>
            </div>
          </div>
        </div>

        <div class="contact-info">
          <div class="info-item">
            <span class="info-icon email-icon"><i class="fa-solid fa-envelope"></i></span>
            <span>${contactList[i].email}</span>
          </div>
          <div class="info-item">
            <span class="info-icon address-icon"><i class="fa-solid fa-location-dot"></i></span>
            <span>${contactList[i].address}</span>
          </div>
          <div class="contact-group">${contactList[i].group}</div>
        </div>

        <div class="contact-card-footer d-flex justify-content-between align-items-center">
          <div class="d-flex gap-2">
            <button class="action-btn call-btn"><i class="fa-solid fa-phone"></i></button>
            <button class="action-btn mail-btn"><i class="fa-solid fa-envelope"></i></button>
          </div>
          <div class="d-flex align-items-center gap-3">
            <button class="action-btn favorite-btn"><i class="fa-solid fa-star"></i></button>
            <button class="icon-action"><i class="fa-regular fa-heart"></i></button>
            <button class="icon-action"><i class="fa-solid fa-pen"></i></button>
            <button class="icon-action delete-btn"><i class="fa-solid fa-trash"></i></button>
          </div>
        </div>
      </div>
    </div>`;
  }
  allContactsCard.innerHTML = box;
}
