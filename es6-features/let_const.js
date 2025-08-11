// console.log(x);
// var x = 20;

// console.log(y);
// let y = 20;
function constCheck() {
    const x = 3;
    if(true){
        const x = 10;
        console.log(x);
    }
    console.log(x);
}
constCheck();