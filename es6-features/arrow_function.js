// function calc(){
//     return 5;
// };
// console.log(calc());

// const calc = (m) => 5*m;
// console.log(calc(6));

// const calc = (m,n) => {
//     console.log('Arrow Function')
//     return 5 * m + n;
// }
// console.log(calc(5,5));
const person = {
    name: "Rao",
    skills: ["HTML", "CSS", "JavaScript"],
    showSkills() {
        this.skills.forEach((skill) => {
            console.log(this);
            console.log(`${this.name} is skilled in ${skill}`);
        })
    
        }
    };
person.showSkills();