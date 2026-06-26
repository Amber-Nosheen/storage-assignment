function signup(){
var email = document.getElementById("semail").value
var pass = document.getElementById("spass").value
localStorage.setItem("Email" , email)
localStorage.setItem("Password" , pass)
location.href = "./signin .html"

}
function signin(){
var email = document.getElementById("iemail").value
var pass = document.getElementById("ipass").value
if(localStorage.getItem("Email") == email && localStorage.getItem("Password") == pass){

alert("account created successfully")

location.href = "./wellcome.html"
}

else{


    alert("wrong Credentials provided !")
}

}
function showWelcome() {
    var email = localStorage.getItem("Email");

    document.getElementById("heading").innerHTML =
    "Welcome " + email;
}

showWelcome();
function logout(){
localStorage.removeItem("Email")
localStorage.removeItem("Password")
location.href="./index.html"

}