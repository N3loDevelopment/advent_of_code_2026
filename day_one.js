const fs = require("fs");

let numbers = [];

numbers = fs.readFileSync("./day_one.txt", "utf8").split("\n").map(Number);



const common = (l, least) => {
  let m = l.reduce((i, j) => i.set(j, (i.get(j) ?? 0) + 1), new Map())
    return [...m
    .entries()]
    .sort((a, b) => least ? a[1] - b[1] : b[1] - a[1])
    .slice(0, 3)
    .reduce((i, j) => i *j[0], 1);
}

console.log(common(numbers))
