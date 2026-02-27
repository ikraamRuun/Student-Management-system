let students = [];
let editIndex = -1;

// Elements
const stdName = document.getElementById('name');
const stdAge = document.getElementById('age');
const phone = document.getElementById('phone');
const stdclass = document.getElementById('stdClass');
const grade = document.getElementById('grade');
const search = document.getElementById('search');
const filterClass = document.getElementById('filterClass');
const filterGrade = document.getElementById('filterGrade');
const output = document.getElementById('studentTable');

document.getElementById('btnSave').addEventListener('click', saveStudent);
search.addEventListener('input', showTable);
filterClass.addEventListener('input', showTable);
filterGrade.addEventListener('input', showTable);

window.onload = () => {
  const data = localStorage.getItem('students');
  if (data) {
    students = JSON.parse(data);
    showTable();
  }
}

function saveToStorage() {
  localStorage.setItem('students', JSON.stringify(students));
}

function saveStudent() {
  if (!stdName.value || !stdAge.value || !phone.value || !stdclass.value || !grade.value) {
    alert('Fadlan buuxi meelaha banaan!');
    return;
  }

  const student = {
    name: stdName.value.trim(),
    age: stdAge.value.trim(),
    phone: phone.value.trim(),
    Class: stdclass.value.trim(),
    grade: grade.value.trim()
  };

  if (editIndex === -1) {
    students.push(student);
  } else {
    students[editIndex] = student;
    editIndex = -1;
    document.getElementById('btnSave').innerText = "Save Student Profile";
  }

  saveToStorage();
  showTable();
  resetForm();
}

function resetForm() {
  [stdName, stdAge, phone, stdclass, grade].forEach(input => input.value = '');
}

function showTable() {
  const filtered = students.filter(s => {
    return (
      s.name.toLowerCase().includes(search.value.toLowerCase()) &&
      (filterClass.value === '' || s.Class == filterClass.value) &&
      (filterGrade.value === '' || s.grade.toLowerCase().includes(filterGrade.value.toLowerCase()))
    );
  });

  output.innerHTML = filtered.map((std, index) => {
    // We find the original index in the main 'students' array
    const originalIndex = students.indexOf(std);
    return `
          <tr>
            <td><strong>${std.name}</strong></td>
            <td>${std.age}</td>
            <td>${std.phone}</td>
            <td><span style="background:#f1f5f9; padding:4px 8px; border-radius:4px;">${std.Class}</span></td>
            <td><span style="color:var(--primary-color); font-weight:bold">${std.grade}</span></td>
            <td class='actions'> 
              <button class="editBtn" onclick="editStudent(${originalIndex})">Edit</button> 
              <button class="deletBtn" onclick='deleteStudent(${originalIndex})'>Delete</button> 
            </td>
          </tr>
        `;
  }).join('');
}

function editStudent(i) {
  let s = students[i];
  stdName.value = s.name;
  stdAge.value = s.age;
  phone.value = s.phone;
  stdclass.value = s.Class;
  grade.value = s.grade;

  editIndex = i;
  document.getElementById('btnSave').innerText = "Update Student Info";
  // window.scrollTo({ top: 0, behavior: 'smooth' });
}

function deleteStudent(i) {
  if (confirm('Ma hubtaa inaad tirtirayso ardaygan?')) {
    students.splice(i, 1);
    saveToStorage();
    showTable();
  }
}
