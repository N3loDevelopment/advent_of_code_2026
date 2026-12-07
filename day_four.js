const fs = require("fs");

const content = fs
  .readFileSync("./day_four.txt", "utf-8")


const solve = (bs) => {
  bs = bs.split(/\r?\n/);

  return bs.reduce((t, b) => {
    const c = [...b];
    const mP = Array.from({ length: c.length }, (_, i) => i + 1)
    .find(p => {
      const g = Array.from({ length: p },(_, s) =>
        c
        .filter((co, i) => i % p === s && co !== "?"));

      return g.every(cos =>
        cos
        .every(co => co === cos[0]));
    });
    return t + mP;
  }, 0);
};




const solve = (input) => {
  b = input.replace(/\s/g, "");

  return Array.from({ length: b.length }, (_, i) => i + 1)
    .find(p => {
      const g = new Array(p).fill(null);
      return [...b].every((c, i) => {
        if (c === "?") return true;

        const s = i % p;

        if (g[s] === null) {
          g[s] = c;
          return true;
        }

        return g[s] === c;
      });
    });
};



console.log(solve(content));

