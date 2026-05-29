let students = [];
let global_id = 0;

function addStudent() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const course = document.getElementById('course').value;
    const branch = document.getElementById('branch').value;
    const rollno = document.getElementById('rollno').value;
    const cgpa = document.getElementById('cgpa').value;

    if (!name || !email || !course || !branch || !rollno || !cgpa) {
        alert("All fields are required!");
        return;
    }

    students.push({
        id: ++global_id,
        name,
        email,
        course,
        branch,
        rollno,
        cgpa
    });

    document.querySelectorAll('input').forEach(input => input.value = '');
    showTable();
}

function showTable() {
    const table = document.getElementById('tbody');
    table.innerHTML = '';

    students.forEach(student => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.course}</td>
            <td>${student.branch}</td>
            <td>${student.rollno}</td>
            <td>${student.cgpa}</td>
            <td>
                <i class="fa fa-pencil" onclick="editStudent(${student.id})"></i>
                <i class="fa fa-trash" onclick="deleteStudent(${student.id})"></i>
            </td>
        `;
        table.appendChild(row);
    });
}

function editStudent(id) {
    const student = students.find(s => s.id === id);
    if (!student) return;

    document.getElementById('name').value = student.name;
    document.getElementById('email').value = student.email;
    document.getElementById('course').value = student.course;
    document.getElementById('branch').value = student.branch;
    document.getElementById('rollno').value = student.rollno;
    document.getElementById('cgpa').value = student.cgpa;

    deleteStudent(id);
}

function deleteStudent(id) {
    students = students.filter(student => student.id !== id);
    showTable();
}

function search() {
    const filter = document.getElementById('search').value.toUpperCase();
    const rows = document.querySelectorAll('#tbody tr');

    rows.forEach(row => {
        const cells = row.querySelectorAll('td');
        const matches = [...cells].some(cell => cell.innerText.toUpperCase().includes(filter));
        row.style.display = matches ? '' : 'none';
    });
}
