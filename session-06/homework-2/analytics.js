
const RAW_STUDENTS = Object.freeze([
  { id: 101, name: "Amina Al-Mansoor", scores: [95, 90, 92], attendance: 98 },
  { id: 102, name: "Carlos Reyes", scores: [80, 85, 78], attendance: 88 },
  { id: 103, name: "Sara Chen", scores: [55, 60, 58], attendance: 70 },
  { id: 104, name: "", scores: [70, 75, 72], attendance: 85 },
]);

const processedCohort = [];
let totalScoreSum = 0;
let passingCount = 0;

for (const student of RAW_STUDENTS) {
  if (!student.scores || student.scores.length === 0) continue;

  const studentName = student.name || "Unknown Student";

  let scoreSum = 0;
  for (const score of student.scores) {
    scoreSum += score;
  }

  const averageScore = Math.round(scoreSum / student.scores.length);
  totalScoreSum += averageScore;

  let letterGrade = "F";
  if (averageScore >= 90) {
    letterGrade = "A";
  } else if (averageScore >= 80) {
    letterGrade = "B";
  } else if (averageScore >= 70) {
    letterGrade = "C";
  } else {
    letterGrade = "F";
  }

  let performanceTier = "";
  switch (letterGrade) {
    case "A":
      performanceTier = "Distinction";
      break;
    case "B":
      performanceTier = "Merit";
      break;
    case "C":
      performanceTier = "Satisfactory";
      break;
    default:
      performanceTier = "Needs Support";
      break;
  }

  const isPassing = averageScore >= 65 && student.attendance >= 75;
  if (isPassing) {
    passingCount++;
  }

  processedCohort.push({
    id: student.id,
    name: studentName,
    averageScore: averageScore,
    letterGrade: letterGrade,
    performanceTier: performanceTier,
    isPassing: isPassing,
  });
}

const cohortClassAverage =
  processedCohort.length > 0
    ? Math.round(totalScoreSum / processedCohort.length)
    : 0;

console.log("=== COHORT PERFORMANCE REPORT ===");
console.log(`Total Students Processed: ${processedCohort.length}`);
console.log(`Cohort Class Average: ${cohortClassAverage}%`);
console.log(`Passing Students: ${passingCount} / ${processedCohort.length}`);

let index = 0;
while (index < processedCohort.length) {
  const record = processedCohort[index];
  const statusLabel = record.isPassing ? "PASS" : "FAIL";
  console.log(
    `[${record.id}] ${record.name} — Avg: ${record.averageScore}% | Grade: ${record.letterGrade} (${record.performanceTier}) | Status: ${statusLabel}`
  );
  index++;
}
console.log("");

console.log("🧪 Running Verification Tests for analytics.js...\n");

console.log(
  processedCohort[3].name === "Unknown Student"
    ? '✅ Test 1 Passed: Empty student name defaulted to "Unknown Student".'
    : `❌ Test 1 FAILED: Expected "Unknown Student", got "${processedCohort[3].name}"`
);

console.log(
  processedCohort[0].averageScore === 92 && processedCohort[0].letterGrade === "A"
    ? "✅ Test 2 Passed: Student 101 average (92%) and grade (A) calculated accurately."
    : `❌ Test 2 FAILED: Expected 92 and "A", got ${processedCohort[0].averageScore} and "${processedCohort[0].letterGrade}"`
);

console.log(
  passingCount === 3
    ? "✅ Test 3 Passed: Passing student count calculated accurately (3)."
    : `❌ Test 3 FAILED: Expected 3 passing students, got ${passingCount}`
);

const rawSafe = RAW_STUDENTS[3].name === "";
console.log(
  rawSafe
    ? "✅ Test 4 Passed: RAW_STUDENTS remained completely unmutated in Heap."
    : "❌ Test 4 FAILED: RAW_STUDENTS was mutated during processing!"
);

console.log("\n🎉 Verification complete!");