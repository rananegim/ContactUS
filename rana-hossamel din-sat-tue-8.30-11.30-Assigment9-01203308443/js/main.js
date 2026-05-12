var imagePersonInput = document.getElementById('imagePerson');
var namePersonInput = document.getElementById('namePerson');
var phonePesronInput = document.getElementById('phonePesron');
var mailPersonInput = document.getElementById('mailPerson');
var addressPersonInput = document.getElementById('addressPerson');
var groupPersonInput = document.getElementById('groupPerson');
var notePersonInput = document.getElementById('notePerson');
var favoriteInput = document.getElementById('favorite');
var emergencyInput = document.getElementById('emergency');
var ROWDATA = document.getElementById('ROWDATA');
var serachInput = document.getElementById('searchInput');
var myModal = new bootstrap.Modal(document.getElementById('exampleModal'));
var addButton = document.getElementById('addButton');
var saveButton = document.getElementById('saveButton');
var indexAfterUpdate;
var numberTotal = document.querySelector('.numberTotal');
var numberfavorites = document.querySelector('.numberfavorites');
var numberEmergency = document.querySelector('.numberEmergency');
var favoriteBox = document.getElementById('favoriteBox');
var emergencyBox = document.getElementById('emergencyBox');

// storage
if (localStorage.getItem('contacts') != null) {

    var contactList = JSON.parse(localStorage.getItem('contacts'));

    DisplayContact(contactList);

    displayStatistics();
    displayFavoriteAndEmergency();

} else {

    var contactList = [];

    DisplayContact(contactList);

    displayStatistics();
    displayFavoriteAndEmergency();
}

// add contact
function addContact() {

    if (
        validateForm(namePersonInput) &&
        validateForm(phonePesronInput) &&
        validateForm(mailPersonInput)
    ) {

        var contact = {
            image: 'images/' + imagePersonInput.files[0]?.name,
            name: namePersonInput.value,
            phone: phonePesronInput.value,
            mail: mailPersonInput.value,
            address: addressPersonInput.value,
            group: groupPersonInput.value,
            note: notePersonInput.value,
            favorite: favoriteInput.checked,
            emergency: emergencyInput.checked
        };

        contactList.push(contact);

        localStorage.setItem('contacts', JSON.stringify(contactList));

        DisplayContact(contactList);

        displayStatistics();
        displayFavoriteAndEmergency();
        clearForm();

        myModal.hide();
    }
}

// clear form
function clearForm() {

    imagePersonInput.value = null;
    namePersonInput.value = null;
    phonePesronInput.value = null;
    mailPersonInput.value = null;
    addressPersonInput.value = null;
    groupPersonInput.value = null;
    notePersonInput.value = null;

    favoriteInput.checked = false;
    emergencyInput.checked = false;
}

// display contacts
function DisplayContact(arr) {

    if (arr.length === 0) {

        ROWDATA.innerHTML = `
        <div class="col-12 text-center text-muted py-5">
            <h5>No contacts found</h5>
            <p>Click "Add Contact" to get started</p>
        </div>`;

        return;
    }

    var cartona = ``;

    for (var i = 0; i < arr.length; i++) {

        cartona += `
        <div class="col-md-6">
            <div class="display p-3 rounded-4 bg-white">

                <div class="top d-flex gap-3">

                    <img style="width: 50px; height: 50px;" src="${arr[i].image}" alt="">

                    <div class="names">

                        <p class="m-0" style="font-size: 16px; font-weight: 600;">
                            ${arr[i].name}
                        </p>

                        <p class="pt-1 d-flex gap-2 align-items-center" style="font-size: 14px; font-weight: 400; color: #6a7282;">

                            <span class="d-flex align-items-center justify-content-center rounded-2"
                            style="width: 22px; height: 22px; background-color: #DBEAFE;">

                                <i class="fa-solid fa-phone text-info" style="font-size: 10px;"></i>

                            </span>

                            ${arr[i].phone}

                        </p>

                    </div>

                </div>

                <p class="d-flex gap-2" style="font-size:14px; font-weight: 400; color: #4a5565;">

                    <span class="d-flex align-items-center justify-content-center rounded-2"
                    style="width: 22px; height: 22px; background-color:#EDE9FE;">

                        <i class="fa-solid fa-envelope" style="color: #7F22FE;"></i>

                    </span>

                    ${arr[i].mail}

                </p>

                <p class="d-flex gap-2" style="font-size:14px; font-weight: 400; color: #4a5565;">

                    <span class="d-flex align-items-center justify-content-center rounded-2"
                    style="width: 22px; height: 22px; background-color:#D0FAE5;">

                        <i class="fa-solid fa-location-dot"
                        style="color: rgba(0, 128, 0, 0.669);"></i>

                    </span>

                    ${arr[i].address}

                </p>

                <hr>

                <div class="bottoms d-flex justify-content-between">

                    <div class="left d-flex gap-2">

                        <button class="PHONE d-flex align-items-center justify-content-center rounded-3 border-0"
                        style="width: 32px; height: 32px;">

                            <i class="fa-solid fa-phone"
                            style="color:rgba(0, 128, 0, 0.669);"></i>

                        </button>

                        <button class="EMAIL d-flex align-items-center justify-content-center rounded-3 border-0"
                        style="width: 32px; height: 32px;">

                            <i class="fa-solid fa-envelope"></i>

                        </button>

                    </div>

                    <div class="right d-flex gap-2">

                        <button class="starFavorite d-flex align-items-center justify-content-center rounded-3 border-0"
                        style="width: 32px; height: 32px;">

                            <i class="fa-regular fa-star"></i>

                        </button>

                        <button class="HeartEmercgy d-flex align-items-center justify-content-center rounded-3 border-0"
                        style="width: 32px; height: 32px;">

                            <i class="fa-regular fa-heart"></i>

                        </button>

                        <button onclick="setContactForUpdate(${i})"
                        class="PenEdit d-flex align-items-center justify-content-center rounded-3 border-0"
                        style="width: 32px; height: 32px;">

                            <i class="fa-solid fa-pen"></i>

                        </button>

                        <button onclick="DeleteContact(${i})"
                        class="TrashDelete d-flex align-items-center justify-content-center rounded-3 border-0"
                        style="width: 32px; height: 32px;">

                            <i class="fa-solid fa-trash"></i>

                        </button>

                    </div>

                </div>

            </div>
        </div>`;
    }

    ROWDATA.innerHTML = cartona;
}

// delete
function DeleteContact(index) {

    Swal.fire({
        title: "Delete contact",
        text: `Are you sure you want to delete ${contactList[index].name}? This action cannot be undone.`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
    }).then((result) => {

        if (result.isConfirmed) {

            contactList.splice(index, 1);

            localStorage.setItem('contacts', JSON.stringify(contactList));

            DisplayContact(contactList);

            displayStatistics();
            displayFavoriteAndEmergency();

            Swal.fire({
                title: "Deleted!",
                text: "Your contact has been deleted.",
                icon: "success"
            });
        }
    });
}

// cancel
function cancel() {
    clearForm();
}

// search
function search() {

    var searchResult = [];

    for (var i = 0; i < contactList.length; i++) {

        if (
            contactList[i].name.toLowerCase().includes(serachInput.value.toLowerCase())
        ) {
            searchResult.push(contactList[i]);
        }
    }

    DisplayContact(searchResult);
}

// set data for update
function setContactForUpdate(i) {

    indexAfterUpdate = i;

    namePersonInput.value = contactList[i].name;
    phonePesronInput.value = contactList[i].phone;
    mailPersonInput.value = contactList[i].mail;
    addressPersonInput.value = contactList[i].address;
    groupPersonInput.value = contactList[i].group;
    notePersonInput.value = contactList[i].note;

    favoriteInput.checked = contactList[i].favorite;
    emergencyInput.checked = contactList[i].emergency;

    addButton.classList.add('d-none');

    saveButton.classList.remove('d-none');

    myModal.show();
}

// update contact
function updateContact() {

    contactList[indexAfterUpdate].image =
        'images/' + imagePersonInput.files[0]?.name;

    contactList[indexAfterUpdate].name = namePersonInput.value;

    contactList[indexAfterUpdate].phone = phonePesronInput.value;

    contactList[indexAfterUpdate].mail = mailPersonInput.value;

    contactList[indexAfterUpdate].address = addressPersonInput.value;

    contactList[indexAfterUpdate].group = groupPersonInput.value;

    contactList[indexAfterUpdate].note = notePersonInput.value;

    contactList[indexAfterUpdate].favorite = favoriteInput.checked;

    contactList[indexAfterUpdate].emergency = emergencyInput.checked;

    localStorage.setItem('contacts', JSON.stringify(contactList));

    DisplayContact(contactList);

    displayStatistics();
    displayFavoriteAndEmergency();

    myModal.hide();

    addButton.classList.remove('d-none');

    saveButton.classList.add('d-none');

    clearForm();
}

// regex validation
function validateForm(element) {

    var regex = {

        namePerson: /^[a-zA-Z]+(([',. -][a-zA-Z ])?[a-zA-Z]*)*$/,

        phonePesron: /^01[0125]\d{8}$/,

        mailPerson: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    };

    if (regex[element.id].test(element.value)) {

        element.classList.add('is-valid');

        element.classList.remove('is-invalid');

        element.nextElementSibling.classList.add('d-none');

        return true;

    } else {

        element.classList.add('is-invalid');

        element.classList.remove('is-valid');

        element.nextElementSibling.classList.remove('d-none');

        return false;
    }
}

// statistics
function displayStatistics() {

    numberTotal.innerHTML = contactList.length;

    var favoriteCount = 0;

    var emergencyCount = 0;

    for (var i = 0; i < contactList.length; i++) {

        if (contactList[i].favorite == true) {
            favoriteCount++;
        }

        if (contactList[i].emergency == true) {
            emergencyCount++;
        }
    }

    numberfavorites.innerHTML = favoriteCount;

    numberEmergency.innerHTML = emergencyCount;
}

//favorites em. sides
function displayFavoriteAndEmergency() {

    var favoriteCartona = ``;

    var emergencyCartona = ``;

    for (var i = 0; i < contactList.length; i++) {

        // favorite
        if (contactList[i].favorite == true) {

            favoriteCartona += `
            
            <div class="top d-flex gap-3 p-2 border-bottom">

                <img 
                style="width: 50px; height: 50px; border-radius: 50%; object-fit: cover;" 
                src="${contactList[i].image}" 
                alt="">

                <div class="names">

                    <p class="m-0" style="font-size: 16px; font-weight: 600;">
                        ${contactList[i].name}
                    </p>

                    <p class="pt-1 d-flex gap-2 align-items-center"
                    style="font-size: 14px; font-weight: 400; color: #6a7282;">

                        <span class="d-flex align-items-center justify-content-center rounded-2"
                        style="width: 22px; height: 22px; background-color: #DBEAFE;">

                            <i class="fa-solid fa-phone text-info"
                            style="font-size: 10px;"></i>

                        </span>

                        ${contactList[i].phone}

                    </p>

                </div>

            </div>`;
        }

        // emergency
        if (contactList[i].emergency == true) {

            emergencyCartona += `
            
            <div class="top d-flex gap-3 p-2 border-bottom">

                <img 
                style="width: 50px; height: 50px; border-radius: 50%; object-fit: cover;" 
                src="${contactList[i].image}" 
                alt="">

                <div class="names">

                    <p class="m-0" style="font-size: 16px; font-weight: 600;">
                        ${contactList[i].name}
                    </p>

                    <p class="pt-1 d-flex gap-2 align-items-center"
                    style="font-size: 14px; font-weight: 400; color: #6a7282;">

                        <span class="d-flex align-items-center justify-content-center rounded-2"
                        style="width: 22px; height: 22px; background-color: #DBEAFE;">

                            <i class="fa-solid fa-phone text-info"
                            style="font-size: 10px;"></i>

                        </span>

                        ${contactList[i].phone}

                    </p>

                </div>

            </div>`;
        }
    }

    favoriteBox.innerHTML = favoriteCartona;

    emergencyBox.innerHTML = emergencyCartona;
}