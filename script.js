let employees = [];
let id = 1;

function addEmployee() {
  let name = document.getElementById("name").value;
  let profession = document.getElementById("profession").value;
  let age = document.getElementById("age").value;
  let message = document.getElementById("message");

  if (name === "" || profession === "" || age === "") {
    message.innerText = "Error : Please make sure all fields are filled";
    message.className = "error";
    return;
  }

  let employee = {
    id: id++,
    name: name,
    profession: profession,
    age: age
  };

  employees.push(employee);

  message.innerText = "Success : Employee Added!";
  message.className = "success";

  document.getElementById("name").value = "";
  document.getElementById("profession").value = "";
  document.getElementById("age").value = "";

  showEmployees();
}

function showEmployees() {
  let list = document.getElementById("list");
  let count = document.getElementById("count");

  list.innerHTML = "";

  count.innerText = employees.length + " Employees Added";

  employees.forEach((emp, index) => {
    let div = document.createElement("div");
    div.className = "employee";

    div.innerHTML = `
      <span>${index + 1}. ${emp.name} - ${emp.profession} - ${emp.age}</span>
      <button onclick="deleteEmployee(${emp.id})">Delete</button>
    `;

    list.appendChild(div);
  });
}

function deleteEmployee(id) {
  employees = employees.filter(emp => emp.id !== id);
  showEmployees();
}
