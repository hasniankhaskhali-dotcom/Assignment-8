let name = document.getElementById('name');
let rollNum = document.getElementById('roll');
let age = document.getElementById('age');
let studentData = JSON.parse(localStorage.getItem('students')) || [];
let div = document.getElementById('div')
displayStudent()

let addStudents = () => {
    let stdName = name.value;
    let stdRoll = rollNum.value;
    let stdAge = age.value;

    let stdObject = {
        id : Date.now(),
        stdName,
        stdRoll,
        stdAge
        
    };

    
    studentData.push(stdObject)

    localStorage.setItem('students', JSON.stringify(studentData));

    console.log(studentData);
    displayStudent()


};

function displayStudent(){
    div.innerHTML = '';

    studentData.forEach((dt) => {
        div.innerHTML += `
        <div class="card">
    <h2>${dt.stdName}</h2>

    <p><strong>Roll No:</strong> ${dt.stdRoll}</p>

    <p><strong>Age:</strong> ${dt.stdAge}</p>

    <div class="btns">
        <button class="deleteBtn" onclick="deleteStudent(${dt.id})">Delete</button>

        <button class="editBtn" onclick="editStudent(${dt.id})">Edit</button>
    </div>
</div>`
    })

    
}

function deleteStudent(id) {

    studentData = studentData.filter((student) => student.id !== id);

    localStorage.setItem("students", JSON.stringify(studentData));

    displayStudent();
}

function editStudent(id) {

    let student = studentData.find((std) => std.id === id);

    let newName = prompt("Enter New Name", student.stdName);
    let newRoll = prompt("Enter New Roll Number", student.stdRoll);
    let newAge = prompt("Enter New Age", student.stdAge);

    if (newName && newRoll && newAge) {

        student.stdName = newName;
        student.stdRoll = newRoll;
        student.stdAge = newAge;

        localStorage.setItem("students", JSON.stringify(studentData));

        displayStudent();
    }
}
