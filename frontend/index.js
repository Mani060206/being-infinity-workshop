const users=[
    {
        "name" : "John Doe",
        "gender" : "Male",
        "image" : "john.png"
    },
    {
        "name" : "Jane Doe",
        "gender" : "Female",
        "image" : "jane.png"
    }
];
var currId=0;
function toggleUser(){
    if(currId==0) currId=1;
    else currId=0;

    const userImage = document.getElementById("user-image");
    userImage.src = users[currId].image;

    const userName= document.getElementById("user-name");
    userName.innerText = users[currId].name;

    const userGender = document.getElementById("user-gender");
    userGender.innerText = users[currId].gender;
}

function randomUser(){
    fetch("https://randomuser.me/api")
    .then(function(res){
        return res.json();
    })
    .then(function(data){
        const userImage = document.getElementById("user-image");
        userImage.src = data.results[0].picture.medium;
        return data;
    })
    .then(function(data){
        const userName = document.getElementById("user-name");
        userName.innerText = data.results[0].name.first + " " + data.results[0].name.last;
        return data;

    })
    .then(function(data){
        const userGender = document.getElementById("user-gender");
        userGender.innerText = data.results[0].gender;
        return data;
    })
}