// select Elements 
var btnAdd =document.getElementById("btnAdd");
var btnSave =document.getElementById("btnSave");
var btnUpdate =document.getElementById("btnUpdate");
var contactForm = document.getElementById("contactForm");
var contactsRow= document.getElementById("contactsRow");
var contactModal=document.getElementById("contactModal")
// select inputs 

var nameInput =document.getElementById("fn");
var numberInput =document.getElementById("phoneNumber");
var emailInput =document.getElementById("email");
var adressInput =document.getElementById("adderss");
var groupInput =document.getElementById("select");
var notesInput =document.getElementById("textarea");
var favCheck =document.getElementById("favoriteCheck");
var emergencyCheck =document.getElementById("emergencyCheck");
var searchInput =document.getElementById("serachInput");

// Error Messeges
var nameError = document.getElementById("nameError");
var phoneError = document.getElementById("phoneError");
var emailError = document.getElementById("emailError");

// global index
var currentIndex =null;

// Array for all contacts
var contactList =[];


// display the data if available
if( localStorage.getItem("contactsContainer") !==null){
    contactList = JSON.parse(localStorage.getItem("contactsContainer"));
     displayContacts();
  };


function getDuplicatedPhone() {

        for (var i = 0; i < contactList.length; i++) {
            if (i != currentIndex && contactList[i].number === numberInput.value.trim()) {
                return contactList[i].name;
            }
        }
        return null;
    }

  function validateName(){
    var regex =  /^[A-Za-z\u0600-\u06FF\s]{3,50}$/;
    var text = nameInput.value.trim();
  
  
    if(regex.test(text)){
      nameError.classList.add("d-none");
      return true
    }
    else{
      
      nameError.classList.remove("d-none");
      return false
    }
  }

  function validatePhoneNumber(){
    var regex =  /^(?:\+20|0)1(?:0|1|2|5)\d{8}$/;
    var text =numberInput.value.trim();
  
  
    if(regex.test(text)){
      phoneError.classList.add("d-none");
      return true
    }
    else{
      
        phoneError.classList.remove("d-none");
      return false
    }
  }
  function validateEmail(){
    var regex =  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var text =emailInput.value.trim();
  
  
    if(regex.test(text)){
       emailError.classList.add("d-none");
      return true
    }
    else{
        
        emailError.classList.remove("d-none");
      return false
    }
  }
btnUpdate.addEventListener("click", showAlert);

contactForm.addEventListener("submit", function(e) {
    e.preventDefault();
 showAlert();  
});

function showAlert(){
    if (nameInput.value==="" || !validateName()) {
        Swal.fire({
            icon: "error",
            title: nameInput.value===""? "Missing Name":"Invalid Name",
            text:  nameInput.value===""? "Please enter a name for the contact!": "Name should contain only letters and spaces (3-50 characters)",
        });
        return;
    }
  
    if (numberInput.value==="" || !validatePhoneNumber()) {
        Swal.fire({
            icon: "error",
            title:numberInput.value===""? "Missing Phone" : "Invalid Phone",
            text: numberInput.value===""?"Please enter a phone number!":"Please enter a valid Egyptian phone number (e.g., 01012345678 or +201012345678)"
        });
        return;
    }

    if (emailInput.value==="" ||!validateEmail()) {
        Swal.fire({
            icon: "error",
            title: emailInput.value===""? "Missing Email" :"Invalid Email",
            text:  emailInput.value===""?"Please enter an Email !": "Please enter a valid Email"
        });
        return;
    }
    
    if (currentIndex === null) {
        addContact();
    } else {
        updateContact();
    }
    
}

  function showForm(){
   contactModal.classList.remove("d-none");
}

function closeForm(){
    contactModal.classList.add("d-none");
    nameError.classList.add("d-none");
    phoneError.classList.add("d-none");
    btnUpdate.classList.add("d-none");
    btnSave.classList.remove("d-none");
    clearform();
}

 function addContact(){
    
    var duplicatedName = getDuplicatedPhone();
    if (duplicatedName) {
        Swal.fire({
            icon: "error",
            title: "Duplicate Phone Number",
            html: `This phone number already belongs to <b>${duplicatedName}</b>`
        });
        return;
    }

   if (validateName()&&validatePhoneNumber()&&validateEmail()){
    var contact ={
        name :nameInput.value.trim(),
        number :numberInput.value.trim(),
        email :emailInput.value,
        adress :adressInput.value.trim(),
        group :groupInput.value,
        notes :notesInput.value.trim(),
        favorite :favCheck.checked,
        emergency :emergencyCheck.checked,
    }

    contactList.push(contact);
  
    localStorage.setItem("contactsContainer",JSON.stringify(contactList));
 
    Swal.fire({
        icon: "success",
        title: "Contact Added!",
        text:  "The contact has been Added successfully.",
        timer:1500,
        showConfirmButton: false,
      });
 displayContacts();
 closeForm();
 clearform(); 
    }
}

 function clearform (){
     nameInput.value = "";
        numberInput.value = "";
        emailInput.value = "";
       adressInput.value = "";
        groupInput.value = "";
       notesInput.value = "";
        favCheck.checked = false;
        emergencyCheck.checked = false;
}

// creat HTML Content
function creatCols(i){
    return `<div class="col-md-6">
    <div class="inner bg-white overflow-hidden rounded-4">
        <div class="header-inner p-3">
            <div class="d-flex gap-2">
                <div class="first-letter position-relative d-flex justify-content-center align-items-center text-white fw-medium fs-5">
                     ${contactList[i].name.charAt(0).toUpperCase()}
                    <div class="position-absolute  ${contactList[i].favorite ? "" : "d-none"} bg-warning fav-badge rounded-circle d-flex justify-content-center align-items-center">
                        <i class="fa-solid fa-star"></i>
                    </div>
                    <div class="position-absolute ${contactList[i].emergency ? "" : "d-none"} pink-bg emrg-badge rounded-circle d-flex justify-content-center align-items-center">
                        <i class="fa-solid text-white fa-heart-pulse"></i>
                    </div>
                </div>
                <div>
                    <h3 class="fs-6 mt-0 m-1"> ${contactList[i].name}</h3>
                    <div class="d-flex gap-2">
                        <div class="phone-icon light-blue-bg rounded-3 d-flex justify-content-center align-items-center">
                            <i class="fa-solid fa-xs blue-color fa-phone"></i>
                        </div>
                        <span class="text-secondary">${contactList[i].number}</span>
                    </div>
                </div>
            </div>
            <div class="d-flex align-items-center gap-2 mt-2">

                ${contactList[i].email ? `
                    <div id="emailIcon" class="phone-icon mt-2 p-3 bg-purple rounded-3 d-flex justify-content-center align-items-center">
                    <i class="fa-solid fa-xs text-main fa-envelope"></i>
                </div>
                <span>${contactList[i].email}</span>
                    `: ""}
            </div>

            <div class="d-flex align-items-center gap-2 mt-2">

                ${contactList[i].adress ? `
                    <div  class="phone-icon mt-2 p-3 bg-green rounded-3 d-flex justify-content-center align-items-center">
                    <i class="fa-solid fa-xs green-color fa-location-dot"></i>
                </div>
                <span class="text-muted">${contactList[i].adress}</span>
                    `: ""}
            </div>

            <div class="mt-2 mb-2 d-flex gap-2">
            ${getGroupBadge(contactList[i].group)}
         ${contactList[i].emergency ? `
        <span class="rounded-3 light-red-bg p-2 fa-xs fw-semibold text-danger">
        <i class="fa-solid fa-heart-pulse"></i>
         Emergency
        </span>
         ` : ""}
        </div>
        </div>
        <div class="footer-inner px-3 py-2 d-flex justify-content-between border-top">
            <div class="d-flex gap-3 align-items-center">
                <a href="tel:${contactList[i].number}" class="text-decoration-none phone-icon footer-icon bg-green rounded-3 d-flex justify-content-center align-items-center">
                    <i class="fa-solid green-color fa-phone"></i>
                </a>
                <a href="mailto:${contactList[i].email}" class="text-decoration-none text-main mail-icon footer-icon bg-purple rounded-3 d-flex justify-content-center align-items-center">
                    <i class="fa-solid  fa-envelope"></i>
                </a>
            </div>
            <div class="action-btns">
                <button onclick="toggleFavorite(${i})"
                        class="btn favorite-add ${contactList[i].favorite? "d-none" : ""}">
                    <i class="fa-regular fa-star"></i>
                </button>

                <!-- remove from fav -->
                <button onclick="toggleFavorite(${i})"
                        class="btn favorite bg-yellow ${contactList[i].favorite? "" : "d-none"}">
                    <i class="fa-solid fa-star text-warning"></i>
                </button>

                <!-- add to emergency -->
                <button onclick="toggleEmergency(${i})"
                        class="btn emergency-add ${contactList[i].emergency? "d-none" : ""}">
                    <i class="fa-regular fa-heart"></i>
                </button>

                <!-- remove from emergency -->
                <button onclick="toggleEmergency(${i})"
                        class="btn emergency light-red-bg ${contactList[i].emergency? "" : "d-none"}">
                    <i class="fa-solid fa-heart-pulse pink-color"></i>
                </button>
                <!-- edit -->
                <button onclick="setUpdateData(${i})" class="btn edit ">
                    <i class="fa-solid fa-pen"></i>
                </button>
                <!-- delete -->
                
                 <button onclick="deleteContact(${i})" class="btn delete ">
                                            <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        </div>
    </div>
</div>`;
}

function getGroupBadge(group) {
    if (!group) return "";

    return `
        <span class="group-badge d-flex justify-content-center align-items-center rounded-2 fa-xs fw-semibold ${group.toLowerCase()}">
            ${group}
        </span>
    `;
}

 function displayContacts(){
    var cartoona ="";

    if (contactList.length === 0) {
        contactsRow.innerHTML = `
            <div id="noContacts"class="d-flex  justify-content-center align-items-center flex-column">
                <div class="no-contacts rounded-4 d-flex justify-content-center align-items-center">
                    <i class="fa-solid fa-address-book"></i>
                </div>
                <p class="text-secondary fw-semibold my-2">No contacts found</p>
                <p>Click "Add Contact" to get started</p>
            </div>`;
        return;
    }
    
    for(var i=0 ; i< contactList.length  ; i++){
    cartoona +=creatCols(i)      
 }

 contactsRow.innerHTML= cartoona;
 displayFavorites();
 displayEmergency();
 setCount();
}

function searchContact(){
    var term = searchInput.value;

    var cartoona ="";
    for ( var i=0    ; i< contactList.length   ;i++  ){
        
         if(contactList[i].name.toLowerCase().includes(term.toLowerCase()) ||contactList[i].number.includes(term) || contactList[i].email.toLowerCase().includes(term.toLowerCase())){
              
                cartoona += creatCols(i);
          }
    }
    if (cartoona === "") {
        cartoona = `
        <div id="noContacts"class="d-flex  justify-content-center align-items-center flex-column">
            <div class="no-contacts rounded-4 d-flex justify-content-center align-items-center">
                <i class="fa-solid fa-address-book"></i>
            </div>
            <p class="text-secondary fw-semibold my-2">No contacts found</p>
            <p>Click "Add Contact" to get started</p>
        </div>`;
    }
    contactsRow.innerHTML=cartoona;
}

function setUpdateData (index){
    currentIndex =index;
    document.getElementById("contactModal").classList.remove("d-none");

    nameInput.value = contactList[index].name;
    numberInput.value = contactList[index].number;
    emailInput.value = contactList[index].email;
    adressInput.value = contactList[index].adress;
    groupInput.value = contactList[index].group;
    notesInput.value = contactList[index].notes;
    favCheck.checked = contactList[index]. favorite;
    emergencyCheck.checked = contactList[index].emergency;

    btnSave.classList.add("d-none");
    btnUpdate.classList.remove("d-none");

}

function updateContact(){

    var duplicatedName = getDuplicatedPhone();
    if (duplicatedName) {
        Swal.fire({
            icon: "error",
            title: "Duplicate Phone Number",
            html: `This phone number already belongs to <b>${duplicatedName}</b>`
        });
        return;
    }

    if (validateName()&&validatePhoneNumber()&&validateEmail()){
    var contact ={
        name :nameInput.value,
        number :numberInput.value,
        email :emailInput.value,
        adress :adressInput.value,
        group :groupInput.value,
        notes :notesInput.value,
        favorite :favCheck.checked,
        emergency :emergencyCheck.checked,
    }
    contactList.splice(currentIndex , 1 , contact);

    localStorage.setItem("contactsContainer",JSON.stringify(contactList));

    Swal.fire({
        title: "Contact Updated!",
        text:  "The contact has been Updated successfully.",
        icon: "success",
        timer:1500,
        showConfirmButton: false,
      });
 displayContacts();
 closeForm();
 clearform();
 btnSave.classList.remove("d-none");
 btnUpdate.classList.add("d-none");
 
 
 

    }

}

function deleteContact(index){
   
    Swal.fire({
        title: 'Delete Contact?',
        text:`Are you sure you want to delete ${contactList[index].name}? This action cannot be undone.`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "gray",
        confirmButtonText: "Yes, delete it!"
      }).then((result) => {
        if (result.isConfirmed) {
            contactList.splice(index,1);
            localStorage.setItem("contactsContainer",JSON.stringify(contactList));
            displayContacts();
            displayFavorites();
            displayEmergency();
            setCount();
            
    Swal.fire({
            title: "Deleted!",
            text: "Contact has been deleted.",
            icon: "success",
            showConfirmButton: false,
            timer: 1500
          });
        }
      });

      
 
}

function setCount(){ 
document.getElementById("totalCount").innerHTML=contactList.length;
document.getElementById("manage").innerHTML= `Manage and organize your ${contactList.length} contacts`;
var favCount = 0;
var emergencyCount = 0;

    for (var i = 0; i < contactList.length; i++) {
        if (contactList[i].favorite) {
            favCount++;
        }
        if (contactList[i].emergency) {
            emergencyCount++;
        }
    }
   
document.getElementById("favCount").innerHTML=favCount;
document.getElementById("emergencyCount").innerHTML=emergencyCount;
}

function toggleFavorite(index) {
    contactList[index].favorite = !contactList[index].favorite;
    localStorage.setItem("contactsContainer", JSON.stringify(contactList));
    displayContacts();
}

function toggleEmergency(index) {
    contactList[index].emergency = !contactList[index].emergency;
    localStorage.setItem("contactsContainer", JSON.stringify(contactList));
    displayContacts();
}

function displayFavorites() {
    var cartoona = "";

    for (var i = 0; i < contactList.length; i++) {
        if (contactList[i].favorite) {
            cartoona += `<a href="tel:${contactList[i].number}" class="p-1 mt-2 d-flex align-items-center gap-2  rounded-2 text-decoration-none ">
                            <div
                                class="first-letter position-relative d-flex justify-content-center align-items-center text-white fw-medium fs-5">
                                ${contactList[i].name.charAt(0).toUpperCase()}

                            </div>
                            <div>
                                <h4 class="fs-6 text-black">${contactList[i].name}</h4>
                                <p class="text-secondary fa-xs">${contactList[i].number}</p>
                            </div>
                            <div class="ms-auto me-2 text-decoration-none phone-icon  bg-green rounded-3 d-flex
                                justify-content-center align-items-center">

                                <i class="fa-solid  fa-xs  green-color fa-phone"></i>
                            </div>
                        </a>`;

        }
       
    }
    if (cartoona === "") {
        cartoona = `
          <p class="text-muted text-center">No Favorites Yet</p>`;
    }

    document.getElementById("favBody").innerHTML = cartoona;
}

function displayEmergency() {
    var cartoona = "";

    for (var i = 0; i < contactList.length; i++) {
        if (contactList[i].emergency) {
            cartoona +=`<a href="tel:${contactList[i].number}" class="p-1 mt-2 d-flex align-items-center gap-2  rounded-2 text-decoration-none ">
                            <div
                                class="first-letter position-relative d-flex justify-content-center align-items-center text-white fw-medium fs-5">
                                ${contactList[i].name.charAt(0).toUpperCase()}

                            </div>
                            <div>
                                <h4 class="fs-6 text-black">${contactList[i].name}</h4>
                                <p class="text-secondary fa-xs">${contactList[i].number}</p>
                            </div>
                            <div class="ms-auto me-2 text-decoration-none phone-icon  bg-green rounded-3 d-flex
                                justify-content-center align-items-center">

                                <i class="fa-solid  fa-xs  green-color fa-phone"></i>
                            </div>
                        </a>`;
        }
       
    }
    if (cartoona === "") {
        cartoona = `
          <p class=" text-muted text-center">No Emergency Contacts</p>`;
    }
    document.getElementById("emergencyBody").innerHTML = cartoona;


}

