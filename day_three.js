const fs = require("fs");

const content = fs
  .readFileSync("./day_tree.txt", "utf-8")
  .trim()
  .split(/\r?\n/);

const indexes = content.flatMap((l, r) =>
  [...l].flatMap((c, co) => (c === "#" ? [{ r, co }] : [])),
);

// part 1

/*const count = indexes.reduce((s, p1, i) =>
        s + indexes.slice(i + 1).filter(p2 => {
            if (p1.r !== p2.r) return false;

            const sz = p2.co - p1.co;
            const b = content[p1.r + sz];

            return (
                b?.[p1.co] === "#" &&
                b?.[p2.co] === "#"
            );
        }).length,
    0
);
*/
// part 2

const count =
  indexes.reduce(
    (s, p1) =>
      s +
      indexes.filter((p2) => {
        if (p1 === p2) return false;

        const dr = p2.r - p1.r;
        const dc = p2.co - p1.co;

        return (
          content[p1.r - dc]?.[p1.co + dr] === "#" &&
          content[p2.r - dc]?.[p2.co + dr] === "#"
        );
      }).length,
    0,
  ) / 4;

console.log(count_part2);
