const [,, num1, num2, operation] = process.argv;

const a = parseFloat(num1);
const b = parseFloat(num2);

switch(operation) {
    case 'add': console.log(a + b); break;
    case 'subtract': console.log(a - b); break;
    case 'multiply': console.log(a * b); break;
    case 'divide': console.log(a / b); break;
    default: console.log('Invalid operation');
}
