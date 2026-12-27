let loginForm=document.querySelector("#loginForm");
loginForm.addEventListener("submit",function(event)
{
 event.preventDefault();
 let username=document.querySelector("#username").value;
 let password=document.querySelector("#password").value;

 if(username==="Admin" && password==="1234"){

    alert("login Successful");
    window.location.href="employee.html";
 }else{
    alert("Invalid Username Or Password");
 }
});