import chalk from "chalk";
let n = 0;

setInterval (() => {
console.log(chalk.red(n));

n = n +1;
}, 1000);