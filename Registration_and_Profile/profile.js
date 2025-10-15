const htmlBody = document.querySelector('body');

let myUser = localStorage.getItem('user');
myUser = JSON.parse(myUser);

console.log(htmlBody);

htmlBody.innerHTML = `
    <h1>Profile</h1>
    <div class="card" style="width: 18rem;">
    <img src="${myUser.profilePicture}" class="card-img-top" alt="...">
    <div class="card-body">
        <h5 class="card-title">${myUser.username}</h5>
        <p class="card-text">${myUser.bio}</p>
        
    </div>
    </div>
`