(function () {
  document.addEventListener("DOMContentLoaded", () => {
    const studentsList = [
      {
        firstName: "Иван",
        lastName: "Иванов",
        middleName: "Иванович",
        birthDate: new Date(2001, 4, 15),
        startYear: 2019,
        faculty: "Информатика",
      },
      {
        firstName: "Мария",
        lastName: "Петрова",
        middleName: "Сергеевна",
        birthDate: new Date(2002, 10, 3),
        startYear: 2020,
        faculty: "Экономика",
      },
      {
        firstName: "Алексей",
        lastName: "Сидоров",
        middleName: "Павлович",
        birthDate: new Date(2000, 1, 20),
        startYear: 2018,
        faculty: "Юриспруденция",
      },
      {
        firstName: "Елена",
        lastName: "Кузнецова",
        middleName: "Игоревна",
        birthDate: new Date(2003, 6, 11),
        startYear: 2021,
        faculty: "Математика",
      },
      {
        firstName: "Дмитрий",
        lastName: "Смирнов",
        middleName: "Олегович",
        birthDate: new Date(2004, 8, 27),
        startYear: 2022,
        faculty: "Физика",
      },
    ];

    let sortColumn = "";
    let sortDir = true;

    const studentsTableBody = document.getElementById("studentsTableBody");
    const addStudentForm = document.getElementById("addStudentForm");
    const formErrors = document.getElementById("formErrors");

    const filterFio = document.getElementById("filterFio");
    const filterFaculty = document.getElementById("filterFaculty");
    const filterStartYear = document.getElementById("filterStartYear");
    const filterEndYear = document.getElementById("filterEndYear");

    const formatDate = (date) => {
      const day = String(date.getDate()).padStart(2, "0");
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const year = date.getFullYear();
      return `${day}.${month}.${year}`;
    };

    const getAge = (birthDate) => {
      const today = new Date();
      let age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      const dayDiff = today.getDate() - birthDate.getDate();

      if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
        age--;
      }

      return age;
    };

    const getAgeWord = (age) => {
      const mod10 = age % 10;
      const mod100 = age % 100;

      if (mod10 === 1 && mod100 !== 11) return "год";
      if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20))
        return "года";
      return "лет";
    };

    const getStudyYearsAndCourse = (startYear) => {
      const endYear = startYear + 4;
      const today = new Date();
      const graduationDate = new Date(endYear, 8, 1);

      if (today >= graduationDate) {
        return `${startYear}-${endYear} (закончил)`;
      }

      let course = today.getFullYear() - startYear;

      if (today.getMonth() >= 8) {
        course += 1;
      }

      return `${startYear}-${endYear} (${course} курс)`;
    };

    const getStudentFio = (student) =>
      `${student.lastName} ${student.firstName} ${student.middleName}`;

    const createStudentRow = (student) => {
      const tr = document.createElement("tr");

      const fioTd = document.createElement("td");
      fioTd.textContent = getStudentFio(student);

      const facultyTd = document.createElement("td");
      facultyTd.textContent = student.faculty;

      const birthTd = document.createElement("td");
      const age = getAge(student.birthDate);
      birthTd.textContent = `${formatDate(student.birthDate)} (${age} ${getAgeWord(age)})`;

      const studyTd = document.createElement("td");
      studyTd.textContent = getStudyYearsAndCourse(student.startYear);

      tr.append(fioTd, facultyTd, birthTd, studyTd);
      return tr;
    };

    const getFilteredStudents = (students) => {
      let filteredStudents = [...students];

      if (filterFio.value.trim() !== "") {
        const fioValue = filterFio.value.trim().toLowerCase();
        filteredStudents = filteredStudents.filter((student) =>
          getStudentFio(student).toLowerCase().includes(fioValue),
        );
      }

      if (filterFaculty.value.trim() !== "") {
        const facultyValue = filterFaculty.value.trim().toLowerCase();
        filteredStudents = filteredStudents.filter((student) =>
          student.faculty.toLowerCase().includes(facultyValue),
        );
      }

      if (filterStartYear.value.trim() !== "") {
        const startYearValue = Number(filterStartYear.value.trim());
        filteredStudents = filteredStudents.filter(
          (student) => student.startYear === startYearValue,
        );
      }

      if (filterEndYear.value.trim() !== "") {
        const endYearValue = Number(filterEndYear.value.trim());
        filteredStudents = filteredStudents.filter(
          (student) => student.startYear + 4 === endYearValue,
        );
      }

      return filteredStudents;
    };

    const getSortedStudents = (students) => {
      const studentsCopy = [...students];

      if (!sortColumn) {
        return studentsCopy;
      }

      studentsCopy.sort((a, b) => {
        let compareResult = 0;

        if (sortColumn === "fio") {
          compareResult = getStudentFio(a).localeCompare(
            getStudentFio(b),
            "ru",
          );
        }

        if (sortColumn === "faculty") {
          compareResult = a.faculty.localeCompare(b.faculty, "ru");
        }

        if (sortColumn === "birthDate") {
          compareResult = a.birthDate - b.birthDate;
        }

        if (sortColumn === "startYear") {
          compareResult = a.startYear - b.startYear;
        }

        return sortDir ? compareResult : -compareResult;
      });

      return studentsCopy;
    };

    const renderStudentsTable = (studentsArray) => {
      studentsTableBody.innerHTML = "";
      studentsArray.forEach((student) => {
        studentsTableBody.append(createStudentRow(student));
      });
    };

    const updateTable = () => {
      const filteredStudents = getFilteredStudents(studentsList);
      const sortedStudents = getSortedStudents(filteredStudents);
      renderStudentsTable(sortedStudents);
    };

    const showErrors = (errors) => {
      formErrors.innerHTML = "";

      if (!errors.length) {
        return;
      }

      const alert = document.createElement("div");
      alert.className = "alert alert-danger";

      const list = document.createElement("ul");
      list.className = "mb-0";

      errors.forEach((error) => {
        const item = document.createElement("li");
        item.textContent = error;
        list.append(item);
      });

      alert.append(list);
      formErrors.append(alert);
    };

    addStudentForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const lastName = document.getElementById("inputLastName").value.trim();
      const firstName = document.getElementById("inputFirstName").value.trim();
      const middleName = document
        .getElementById("inputMiddleName")
        .value.trim();
      const birthDateValue = document.getElementById("inputBirthDate").value;
      const startYearValue = document
        .getElementById("inputStartYear")
        .value.trim();
      const faculty = document.getElementById("inputFaculty").value.trim();

      const errors = [];
      const today = new Date();
      const minBirthDate = new Date(1900, 0, 1);
      const currentYear = today.getFullYear();

      if (!lastName) {
        errors.push("Введите фамилию.");
      }

      if (!firstName) {
        errors.push("Введите имя.");
      }

      if (!middleName) {
        errors.push("Введите отчество.");
      }

      if (!birthDateValue) {
        errors.push("Введите дату рождения.");
      }

      if (!startYearValue) {
        errors.push("Введите год начала обучения.");
      }

      if (!faculty) {
        errors.push("Введите факультет.");
      }

      let birthDate = null;
      if (birthDateValue) {
        const [year, month, day] = birthDateValue.split("-").map(Number);
        birthDate = new Date(year, month - 1, day);

        if (birthDate < minBirthDate || birthDate > today) {
          errors.push(
            "Дата рождения должна быть в диапазоне от 01.01.1900 до текущей даты.",
          );
        }
      }

      const startYear = Number(startYearValue);
      if (startYearValue && (startYear < 2000 || startYear > currentYear)) {
        errors.push(
          `Год начала обучения должен быть в диапазоне от 2000 до ${currentYear}.`,
        );
      }

      if (errors.length) {
        showErrors(errors);
        return;
      }

      showErrors([]);

      studentsList.push({
        firstName,
        lastName,
        middleName,
        birthDate,
        startYear,
        faculty,
      });

      addStudentForm.reset();
      updateTable();
    });

    document.getElementById("sortFio").addEventListener("click", () => {
      if (sortColumn === "fio") {
        sortDir = !sortDir;
      } else {
        sortColumn = "fio";
        sortDir = true;
      }
      updateTable();
    });

    document.getElementById("sortFaculty").addEventListener("click", () => {
      if (sortColumn === "faculty") {
        sortDir = !sortDir;
      } else {
        sortColumn = "faculty";
        sortDir = true;
      }
      updateTable();
    });

    document.getElementById("sortBirthdate").addEventListener("click", () => {
      if (sortColumn === "birthDate") {
        sortDir = !sortDir;
      } else {
        sortColumn = "birthDate";
        sortDir = true;
      }
      updateTable();
    });

    document.getElementById("sortStartYear").addEventListener("click", () => {
      if (sortColumn === "startYear") {
        sortDir = !sortDir;
      } else {
        sortColumn = "startYear";
        sortDir = true;
      }
      updateTable();
    });

    filterFio.addEventListener("input", () => updateTable());
    filterFaculty.addEventListener("input", () => updateTable());
    filterStartYear.addEventListener("input", () => updateTable());
    filterEndYear.addEventListener("input", () => updateTable());

    updateTable();
  });
})();
