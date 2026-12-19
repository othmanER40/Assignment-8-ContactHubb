// Modal
var contactModal = document.getElementById("contactModal");

// Buttons
var btnOpenModal = document.getElementById("btnOpenModal");
var btnCloseModal = document.getElementById("btnCloseModal");
var btnCancel = document.getElementById("btnCancel");


// Contact Inputs
var contactNameInput = document.getElementById("contactName");
var contactPhoneInput = document.getElementById("contactPhone");
var contactEmailInput = document.getElementById("contactEmail");
var contactAddressInput = document.getElementById("contactAddress");
var contactGroupInput = document.getElementById("contactGroup");
var contactNotesInput = document.getElementById("contactNotes");


btnOpenModal.addEventListener('click',function(){
    contactModal.classList.remove('d-none')
})
btnCloseModal.addEventListener('click',function(){
    contactModal.classList.add('d-none')
})
btnCancel.addEventListener('click',function(){
    contactModal.classList.add('d-none')
})