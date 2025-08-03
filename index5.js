
let person = {
  firstName: "John",
  lastName: "Doe",
  age: 30,
  gender: "male",
  getFullName() {
    return `${this.firstName} ${this.lastName}`;
  },
  introduce() {
    return `Hello, I'm ${this.getFullName()}, a ${this.age}-year-old ${this.gender}.`;
  }
};


let student = {
  __proto__: person,
  university: "Harvard University",
  major: "Computer Science",
  year: "Junior",
  gpa: 3.1,
  introduce() {
    return `${this.__proto__.introduce()} I'm a ${this.year} studying ${this.major} at ${this.university} with a ${this.gpa} GPA.`;
  }
};

let doctor = {
  specialty: "Cardiology",
  hospital: "Massachusetts General Hospital",
  yearsOfExperience: 7,
  introduce() {
    return `${this.__proto__.introduce()} I'm a ${this.specialty} specialist with ${this.yearsOfExperience} years of experience working at ${this.hospital}.`;
  }
};

console.log(person.introduce());
console.log(student.introduce());
console.log(doctor.introduce());

 function findMinMax(arr = prompt("Enter numbers ").split(',').map(Number)) {
      if (arr.length === 0 || arr.some(isNaN)) {
        console.log("Invalid input or empty array.");
        return;
      }

      let min = Math.min(...arr); function findMinMax(arr = prompt("Enter numbers separated by commas (مثال: 4,6,2,3,10)").split(',').map(Number)) {
      if (arr.length === 0 || arr.some(isNaN)) {
        console.log("Invalid input or empty array.");
        return;
      }

      let min = Math.min(...arr);
      let max = Math.max(...arr);

      console.log("Min:", min);
      console.log("Max:", max);
    }

    // استدعاء الدالة:
    findMinMax();
      let max = Math.max(...arr);

      console.log("Min:", min);
      console.log("Max:", max);
    }

   
    findMinMax();

