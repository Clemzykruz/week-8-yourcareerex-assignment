/** @format */

// Question 5
// Create an object called school.
// The object should contain:
// schoolName
// location
// students
// The students property should contain an array of three student objects.
// Print the name of the second student.

const school = {
  schoolName: "Vission College",
  location: "Dubai",
  students: [
    {
      firstStudent: "Leonel Messi",
    },
    {
      secondStudent: "Christiano Ronaldo",
    },
    {
      thirdStudent: "Lamine Yamal",
    },
  ],
};

const secondStudentName = school.students[1].secondStudent;
console.log(`The name of the second student ${secondStudentName}`);
