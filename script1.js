let students = [];
let studentId = 1;

function processStudent() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const cgpa = parseFloat(document.getElementById('cgpa').value);
    const course = document.getElementById('course').value;
    const branch = document.getElementById('branch').value;
    const rollno = document.getElementById('rollno').value;

    if (!name || !email || !cgpa || !course || !branch || !rollno) {
        alert("Please fill in all fields.");
        return;
    }

    let section = '';
    if (cgpa >= 7.5) {
        section = 'Section A (Award)';
    } else if (cgpa < 7 && cgpa >= 6) {
        section = 'Section B (Extra Classes)';
    } else {
        section = 'Section C (Extra Classes & Class Test)';
    }

    const student = {
        id: studentId++,
        name,
        email,
        cgpa,
        course,
        branch,
        rollno,
        section
    };

    students.push(student);
    displayStudents();
    clearForm();
}

function displayStudents() {
    const tableBody = document.getElementById('student-table-body');
    tableBody.innerHTML = '';

    students.forEach(student => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.cgpa}</td>
            <td>${student.course}</td>
            <td>${student.branch}</td>
            <td>${student.rollno}</td>
            <td>${student.section}</td>
            <td class="actions">
                <i class="fa fa-pencil" onclick="editStudent(${student.id})"></i>
                <i class="fa fa-trash" onclick="deleteStudent(${student.id})"></i>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

function clearForm() {
    document.getElementById('name').value = '';
    document.getElementById('email').value = '';
    document.getElementById('cgpa').value = '';
    document.getElementById('course').value = '';
    document.getElementById('branch').value = '';
    document.getElementById('rollno').value = '';
}

function editStudent(id) {
    const student = students.find(s => s.id === id);
    if (student) {
        document.getElementById('name').value = student.name;
        document.getElementById('email').value = student.email;
        document.getElementById('cgpa').value = student.cgpa;
        document.getElementById('course').value = student.course;
        document.getElementById('branch').value = student.branch;
        document.getElementById('rollno').value = student.rollno;
        deleteStudent(id);
    }
}

function deleteStudent(id) {
    students = students.filter(student => student.id !== id);
    displayStudents();
}
