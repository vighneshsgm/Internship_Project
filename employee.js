let employeeForm = document.querySelector("#employeeForm");
employeeForm.addEventListener("submit", function(event){
    event.preventDefault();

    let employee={
        name: document.querySelector("#employeeName").value,

        id: document.querySelector("#employeeId").value,

        age: document.querySelector("#age").value,

        gender: document.querySelector("#gender").value,

        designation: document.querySelector("#designation").value,

        email: document.querySelector("#email").value,

        department: document.querySelector("#department").value,

        salary: document.querySelector("#salary").value,

        city: document.querySelector("#city").value

    };
    console.log(employee);
    localStorage.setItem("employeeData", JSON.stringify(employee));
    window.location.href = "output.html";

});