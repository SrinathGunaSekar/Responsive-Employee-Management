const employees = [
    {
        id: 101,
        name: "Srinath G",
        department: "IT",
        designation: "Java Developer",
        experience: 2,
        email: "srinath@gmail.com",
        phone: "9876543210",
        image: "https://randomuser.me/api/portraits/men/1.jpg"
    },
    {
        id: 102,
        name: "Rahul Sharma",
        department: "HR",
        designation: "HR Executive",
        experience: 4,
        email: "rahul@gmail.com",
        phone: "9876543211",
        image: "https://randomuser.me/api/portraits/men/2.jpg"
    },
    {
        id: 103,
        name: "Priya Nair",
        department: "IT",
        designation: "Frontend Developer",
        experience: 3,
        email: "priya@gmail.com",
        phone: "9876543212",
        image: "https://randomuser.me/api/portraits/women/3.jpg"
    },
    {
        id: 104,
        name: "Arjun Kumar",
        department: "Finance",
        designation: "Accountant",
        experience: 5,
        email: "arjun@gmail.com",
        phone: "9876543213",
        image: "https://randomuser.me/api/portraits/men/4.jpg"
    },
    {
        id: 105,
        name: "Meera Joshi",
        department: "Marketing",
        designation: "Marketing Executive",
        experience: 2,
        email: "meera@gmail.com",
        phone: "9876543214",
        image: "https://randomuser.me/api/portraits/women/5.jpg"
    },
    {
        id: 106,
        name: "Vikram Singh",
        department: "Sales",
        designation: "Sales Manager",
        experience: 6,
        email: "vikram@gmail.com",
        phone: "9876543215",
        image: "https://randomuser.me/api/portraits/men/6.jpg"
    }
];

const container = document.getElementById("employeeContainer");
const search = document.getElementById("search");
const department = document.getElementById("department");
const designation = document.getElementById("designation");
const experience = document.getElementById("experience");
const searchBtn = document.getElementById("searchBtn");
const resetBtn = document.getElementById("resetBtn");
function displayEmployees(employeeList){
    container.innerHTML = "";
    employeeList.forEach(function(emp){
        container.innerHTML += `
        <article class="employee-card">
            <img src="${emp.image}" alt="${emp.name}">
            <h2>${emp.name}</h2>
            <p><strong>ID :</strong> ${emp.id}</p>
            <p><strong>Department :</strong> ${emp.department}</p>
            <p><strong>Designation :</strong> ${emp.designation}</p>
            <p><strong>Experience :</strong> ${emp.experience} Years</p>
            <p><strong>Email :</strong> ${emp.email}</p>
            <p><strong>Phone :</strong> ${emp.phone}</p>
            <div class="buttons">
                <button>View</button>
                <button>Edit</button>
                <button>Delete</button>
            </div>
        </article>`;
    });
}
displayEmployees(employees);
searchBtn.addEventListener("click", function(){
    const keyword = search.value.toLowerCase();
    const result = employees.filter(function(emp){
        return emp.name.toLowerCase().includes(keyword);
    });
    displayEmployees(result);
});
department.addEventListener("change", filterEmployees);
designation.addEventListener("change", filterEmployees);
experience.addEventListener("change", filterEmployees);
function filterEmployees(){
    const dept = department.value;
    const role = designation.value;
    const exp = experience.value;
    const filtered = employees.filter(function(emp){
        let departmentMatch =dept === "" || emp.department === dept;
        let designationMatch =role === "" || emp.designation === role;
        let experienceMatch = true;
        if(exp === "0-2"){
            experienceMatch = emp.experience <= 2;
        }
        else if(exp === "3-5"){
            experienceMatch =
                emp.experience >= 3 &&
                emp.experience <= 5;
        }
        else if(exp === "5+"){
            experienceMatch = emp.experience > 5;
        }
        return departmentMatch &&
               designationMatch &&
               experienceMatch;
    });
    displayEmployees(filtered);
}
resetBtn.addEventListener("click", function(){
    search.value = "";
    department.value = "";
    designation.value = "";
    experience.value = "";
    displayEmployees(employees);
});