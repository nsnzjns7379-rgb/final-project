class Student {
    #grades;
    #attendance;

    constructor(name, grades, attendance) {
        this.name = name;
        this.grades = grades;
        this.attendance = attendance;
    }

    set grades(values) {
        if (!Array.isArray(values) || values.length !== 3) {
            throw new Error("يجب إدخال درجات المواد الثلاث");
        }
        for (let g of values) {
            if (isNaN(g) || g < 0 || g > 100) {
                throw new Error("الدرجات يجب أن تكون أرقاماً بين 0 و 100");
            }
        }
        this.#grades = values;
    }

    get grades() {
        return this.#grades;
    }

    set attendance(value) {
        if (isNaN(value) || value < 0 || value > 100) {
            throw new Error("نسبة الحضور يجب أن تكون بين 0 و 100");
        }
        this.#attendance = value;
    }

    get attendance() {
        return this.#attendance;
    }

    getAverage() {
        let sum = this.#grades.reduce((acc, curr) => acc + curr, 0);
        return sum / this.#grades.length;
    }
}

let studentsList = [];

let nameInput = document.getElementById("studentName");
let g1Input = document.getElementById("grade1");
let g2Input = document.getElementById("grade2");
let g3Input = document.getElementById("grade3");
let attInput = document.getElementById("attendance");

let addBtn = document.getElementById("addBtn");
let mercyBtn = document.getElementById("mercyBtn");

let errorBox = document.getElementById("errorBox");
let studentsDisplay = document.getElementById("studentsDisplay");
let reportDisplay = document.getElementById("reportDisplay");

addBtn.onclick = function () {
    errorBox.classList.add("d-none");
    errorBox.innerText = "";

    try {
        let name = nameInput.value.trim();
        if (name === "") {
            throw new Error("من فضلك أدخل اسم الطالب");
        }

        let g1 = parseFloat(g1Input.value);
        let g2 = parseFloat(g2Input.value);
        let g3 = parseFloat(g3Input.value);
        let att = parseFloat(attInput.value);

        let newStudent = new Student(name, [g1, g2, g3], att);
        studentsList.push(newStudent);

        studentsDisplay.innerHTML += `<p class="border-bottom pb-1 mb-1">الطالب: <strong>${newStudent.name}</strong> - المتوسط: ${newStudent.getAverage().toFixed(1)}</p>`;

        nameInput.value = "";
        g1Input.value = "";
        g2Input.value = "";
        g3Input.value = "";
        attInput.value = "";

    } catch (error) {
        errorBox.innerText = error.message;
        errorBox.classList.remove("d-none");
    }
};

mercyBtn.onclick = function () {
    let struggling = studentsList.filter(st => {
        let avg = st.getAverage();
        return avg >= 40 && avg <= 49;
    });

    if (struggling.length === 0) {
        reportDisplay.innerHTML = `<p class="text-muted">لا يوجد طلاب متعثرون يستحقون درجات الرأفة حالياً.</p>`;
        return;
    }

    let updatedStudents = struggling.map(st => {
        return {
            name: st.name,
            newAvg: st.getAverage() + 5
        };
    });

    let totalAvg = updatedStudents.reduce((sum, st) => sum + st.newAvg, 0);
    let generalAvg = totalAvg / updatedStudents.length;

    let namesList = updatedStudents.map(st => st.name).join(" ، ");

    reportDisplay.innerHTML = `
        <div class="alert alert-info mb-0">
            <p class="mb-1"><strong>عدد الطلاب المتعثرين:</strong> ${updatedStudents.length}</p>
            <p class="mb-1"><strong>أسماء الطلاب:</strong> ${namesList}</p>
            <p class="mb-0"><strong>المتوسط العام بعد الرأفة:</strong> ${generalAvg.toFixed(2)}</p>
        </div>
    `;
};
