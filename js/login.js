function login(){

let username =
document.getElementById("username").value;

let password =
document.getElementById("password").value;

if(username === "student" &&
password === "123456")
{
window.location.href =
"dashboard.html";
}
else
{
document
.getElementById("errorMsg")
.classList.remove("d-none");
}

}