const myForm = document.getElementById('my-form');

myForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const formFields = document.querySelectorAll('.form-control');

    const myUser = {};
    formFields.forEach((field) => {
        myUser[field.id] = field.value;
    });
    jsonUser = json.stringify(myUser);  // Serialize JS object in JSON to be stored in local storage
    localStorage.setItem('user', jsonUser);

    window.location.href = 'profile.html';

})

document.querySelector('#logout').addEventListener('click', () => {
    localStorage.removeItem('user');    // Removed everything in local storage with the key of user 
})