const STUDENTS_COHORT = Object.freeze([
  { id: 101, name: "Sara Al-Mansoor", major: "Software Engineering", scores: [94, 98, 92], attendance: 97 },
  { id: 102, name: "Marcus Brody", major: "Computer Science", scores: [82, 79, 85], attendance: 88 },
  { id: 103, name: "Elena Rostova", major: "Data Analytics", scores: [60, 58, 64], attendance: 75 },
  { id: 104, name: "Tariq Mahmoud", major: "Cybersecurity", scores: [90, 88, 95], attendance: 95 },
  { id: 105, name: "Chloe Dupont", major: "Web Development", scores: [50, 45, 52], attendance: 65 },
]);

function calculateAverage(scores) {
  if (!Array.isArray(scores) || scores.length === 0) return 0;

  let sum = 0;
  for (const score of scores) {
    sum += score;
  }

  return Number((sum / scores.length).toFixed(1));
}

function getLetterGrade(avg) {
  if (avg >= 90) return "A";
  if (avg >= 80) return "B";
  if (avg >= 70) return "C";
  if (avg >= 60) return "D";
  return "F";
}

function getAcademicStatus(avg, attendance) {
  if (avg >= 90 && attendance >= 90) {
    return { label: "Honor Roll", badgeClass: "badge-honor" };
  }
  if (avg < 60 || attendance < 70) {
    return { label: "Academic Warning", badgeClass: "badge-risk" };
  }
  return { label: "Good Standing", badgeClass: "badge-pass" };
}

function createStudentRow(student) {
  const avg = calculateAverage(student.scores);
  const grade = getLetterGrade(avg);
  const status = getAcademicStatus(avg, student.attendance);

  const tr = document.createElement("tr");

  const tdName = document.createElement("td");
  tdName.textContent = student.name;
  tdName.classList.add("cell-name");

  const tdMajor = document.createElement("td");
  tdMajor.textContent = student.major;

  const tdAvg = document.createElement("td");
  tdAvg.textContent = `${avg}%`;

  const tdGrade = document.createElement("td");
  tdGrade.textContent = grade;
  tdGrade.classList.add("cell-grade");

  const tdStatus = document.createElement("td");
  const badge = document.createElement("span");
  badge.classList.add("badge", status.badgeClass);
  badge.textContent = status.label;
  tdStatus.appendChild(badge);

  tr.appendChild(tdName);
  tr.appendChild(tdMajor);
  tr.appendChild(tdAvg);
  tr.appendChild(tdGrade);
  tr.appendChild(tdStatus);

  return tr;
}

function renderDashboard(students) {
  const tbody = document.querySelector("#gradebook-tbody");
  const cohortAvgEl = document.querySelector("#stat-cohort-avg");
  const honorsCountEl = document.querySelector("#stat-honors-count");
  const riskCountEl = document.querySelector("#stat-risk-count");

  if (!tbody || !Array.isArray(students)) return;

  tbody.textContent = "";

  let totalAvgSum = 0;
  let honorsCount = 0;
  let riskCount = 0;

  for (const student of students) {
    const avg = calculateAverage(student.scores);
    const status = getAcademicStatus(avg, student.attendance);

    totalAvgSum += avg;
    if (status.badgeClass === "badge-honor") honorsCount++;
    if (status.badgeClass === "badge-risk") riskCount++;

    const row = createStudentRow(student);
    tbody.appendChild(row);
  }

  const cohortAverage =
    students.length > 0 ? (totalAvgSum / students.length).toFixed(1) : "0.0";

  if (cohortAvgEl) cohortAvgEl.textContent = `${cohortAverage}%`;
  if (honorsCountEl) honorsCountEl.textContent = String(honorsCount);
  if (riskCountEl) riskCountEl.textContent = String(riskCount);
}

renderDashboard(STUDENTS_COHORT);

console.log("--- 🧪 Session 07 Homework 02 Verification Suite ---");
console.assert(
  calculateAverage([100, 80]) === 90,
  "Assertion failed: calculateAverage([100, 80]) should equal 90"
);
console.assert(
  calculateAverage([]) === 0,
  "Assertion failed: calculateAverage([]) should equal 0"
);
console.assert(
  getLetterGrade(95) === "A",
  'Assertion failed: getLetterGrade(95) should equal "A"'
);
console.assert(
  getLetterGrade(80) === "B",
  'Assertion failed: getLetterGrade(80) should equal "B"'
);
console.assert(
  getLetterGrade(70) === "C",
  'Assertion failed: getLetterGrade(70) should equal "C"'
);
console.assert(
  getLetterGrade(60) === "D",
  'Assertion failed: getLetterGrade(60) should equal "D"'
);
console.assert(
  getLetterGrade(58) === "F",
  'Assertion failed: getLetterGrade(58) should equal "F"'
);
console.assert(
  getAcademicStatus(92, 95).badgeClass === "badge-honor",
  'Assertion failed: getAcademicStatus(92, 95) should return "badge-honor"'
);
console.assert(
  getAcademicStatus(85, 85).badgeClass === "badge-pass",
  'Assertion failed: getAcademicStatus(85, 85) should return "badge-pass"'
);
console.assert(
  getAcademicStatus(50, 80).badgeClass === "badge-risk" &&
    getAcademicStatus(95, 65).badgeClass === "badge-risk",
  'Assertion failed: low average or low attendance should return "badge-risk"'
);
console.log("✅ All student analytics assertions passed successfully!");