const { existsSync, readFileSync, writeFileSync } = require('fs');
const { createServer } = require('http');

const DB_FILE = './db.json';
const URI_PREFIX = '/api/students';
const PORT = 3000;

class StudentApiError extends Error {
  constructor(statusCode, data) {
    super();
    this.statusCode = statusCode;
    this.data = data;
  }
}

function ensureDbFile() {
  if (!existsSync(DB_FILE)) {
    writeFileSync(DB_FILE, '[]', { encoding: 'utf8' });
  }
}

function readStudents() {
  ensureDbFile();
  const raw = readFileSync(DB_FILE, { encoding: 'utf8' }) || '[]';
  return JSON.parse(raw);
}

function writeStudents(students) {
  writeFileSync(DB_FILE, JSON.stringify(students, null, 2), { encoding: 'utf8' });
}

function drainJson(req) {
  return new Promise((resolve, reject) => {
    let data = '';

    req.on('data', (chunk) => {
      data += chunk;
    });

    req.on('end', () => {
      try {
        resolve(data ? JSON.parse(data) : {});
      } catch (error) {
        reject(new StudentApiError(400, { message: 'Некорректный JSON в теле запроса.' }));
      }
    });
  });
}

function validateStudentData(data) {
  const errors = [];

  const student = {
    firstName: data.firstName ? String(data.firstName).trim() : '',
    lastName: data.lastName ? String(data.lastName).trim() : '',
    middleName: data.middleName ? String(data.middleName).trim() : '',
    birthDate: data.birthDate ? String(data.birthDate).trim() : '',
    startYear: Number(data.startYear),
    faculty: data.faculty ? String(data.faculty).trim() : '',
  };

  const today = new Date();
  const minBirthDate = new Date(1900, 0, 1);
  const currentYear = today.getFullYear();
  const birthDate = student.birthDate ? new Date(student.birthDate) : null;

  if (!student.lastName) errors.push({ field: 'lastName', message: 'Не указана фамилия.' });
  if (!student.firstName) errors.push({ field: 'firstName', message: 'Не указано имя.' });
  if (!student.middleName) errors.push({ field: 'middleName', message: 'Не указано отчество.' });
  if (!student.birthDate) errors.push({ field: 'birthDate', message: 'Не указана дата рождения.' });
  if (!student.faculty) errors.push({ field: 'faculty', message: 'Не указан факультет.' });

  if (!Number.isInteger(student.startYear)) {
    errors.push({ field: 'startYear', message: 'Год начала обучения должен быть числом.' });
  } else if (student.startYear < 2000 || student.startYear > currentYear) {
    errors.push({
      field: 'startYear',
      message: `Год начала обучения должен быть в диапазоне от 2000 до ${currentYear}.`,
    });
  }

  if (student.birthDate) {
    if (Number.isNaN(birthDate.getTime())) {
      errors.push({ field: 'birthDate', message: 'Некорректная дата рождения.' });
    } else if (birthDate < minBirthDate || birthDate > today) {
      errors.push({
        field: 'birthDate',
        message: 'Дата рождения должна быть в диапазоне от 01.01.1900 до текущей даты.',
      });
    }
  }

  if (errors.length) {
    throw new StudentApiError(422, { errors });
  }

  return student;
}

function getStudentList() {
  return readStudents();
}

function getStudent(studentId) {
  const student = readStudents().find(({ id }) => id === studentId);

  if (!student) {
    throw new StudentApiError(404, { message: 'Студент не найден.' });
  }

  return student;
}

function createStudent(data) {
  const newStudent = validateStudentData(data);
  newStudent.id = Date.now().toString();

  const students = readStudents();
  students.push(newStudent);
  writeStudents(students);

  return newStudent;
}

function deleteStudent(studentId) {
  const students = readStudents();
  const studentIndex = students.findIndex(({ id }) => id === studentId);

  if (studentIndex === -1) {
    throw new StudentApiError(404, { message: 'Студент не найден.' });
  }

  students.splice(studentIndex, 1);
  writeStudents(students);

  return { message: 'Студент удалён.' };
}

ensureDbFile();

createServer(async (req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (!req.url || !req.url.startsWith(URI_PREFIX)) {
    res.statusCode = 404;
    res.end(JSON.stringify({ message: 'Маршрут не найден.' }));
    return;
  }

  const path = req.url.slice(URI_PREFIX.length);

  try {
    let body = null;

    if (path === '' || path === '/') {
      if (req.method === 'GET') {
        body = getStudentList();
      } else if (req.method === 'POST') {
        const newStudent = createStudent(await drainJson(req));
        res.statusCode = 201;
        res.setHeader('Location', `${URI_PREFIX}/${newStudent.id}`);
        body = newStudent;
      } else {
        throw new StudentApiError(405, { message: 'Метод не поддерживается.' });
      }
    } else {
      const studentId = path.slice(1);

      if (req.method === 'GET') {
        body = getStudent(studentId);
      } else if (req.method === 'DELETE') {
        body = deleteStudent(studentId);
      } else {
        throw new StudentApiError(405, { message: 'Метод не поддерживается.' });
      }
    }

    res.end(JSON.stringify(body));
  } catch (error) {
    if (error instanceof StudentApiError) {
      res.statusCode = error.statusCode;
      res.end(JSON.stringify(error.data));
      return;
    }

    console.error(error);
    res.statusCode = 500;
    res.end(JSON.stringify({ message: 'Внутренняя ошибка сервера.' }));
  }
}).listen(PORT, () => {
  console.log(`Сервер студентов запущен: http://localhost:${PORT}${URI_PREFIX}`);
});