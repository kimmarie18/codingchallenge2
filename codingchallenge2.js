// 1
// data set 1
const markMass = 78
const markHeight = 1.69
const markBMI = markMass / (markHeight ** 2)
// console.log(markBMI);

const johnMass = 92
const johnHeight = 1.95
const johnBMI = johnMass / (johnHeight ** 2)
// console.log(johnBMI);
// 2
if (markBMI > johnBMI) {
    console.log("Mark's BMI is higher than John's");
} else {
    console.log("John's BMI is higher than Mark's");
}
// 3
const higherBMI = `Mark's BMI ${markBMI.toFixed(1)} is higher than John's ${johnBMI.toFixed(1)}!`;
console.log(higherBMI);

const markMass1 = 95
const markHeight1 = 1.88
const markBMI1 = markMass1 / (markHeight1 ** 2)
// console.log(markBMI1);

const johnMass1 = 85
const johnHeight1 = 1.76
const johnBMI1 = johnMass1 / (johnHeight1 ** 2)
// console.log(johnBMI1);

if (markBMI1 > johnBMI1) {
    console.log("Mark's BMI is higher than John's");
} else {
    console.log("John's BMI is higher than Mark's");
}

const higherBMI1 = `John's BMI ${johnBMI1.toFixed(1)} is higher than Mark's ${markBMI1.toFixed(1)}!`;
console.log(higherBMI1);