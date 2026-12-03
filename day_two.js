const way = "roygbv";

const path = "byoobryorrbbvorbrvryvrvyvbbobbbbvborybyryyovborrbbrvvrrrrbboryroooyyrborbybbbrvvyobvybrbrrrorrybrvbrrroobbbobrbyovyvvrvybybbyyrrrbbvybbbrrrvobovbbrbvyryyybyobyrvybbrvbrbbbryorybrobrvboyyyoovbboryvbvrbbvborrboovobrorrrvyoryyvbvrbyyvryrorvbbbrvbrbyoorrvoobvryyvryyyyvooryrbbbbbobbyyvvrrryyobbbbbryyrbybrrrorrobyrvyyyoovybobbbbbroobyoyrrobryboyrbroyyvyyorobbyrrobrrbrrrorvovryvoorvvvyrbbbybbvrvvbbrbyroybyvvrrbbvrvbbvrrvorrryrbbrvboybrybobbyorbvbrbrrbbyorryyyrobobryoyvbboobbvboorvryooybvvobbrrybryyroyrrbryoroybrrybrvooybobbyrrrobrbvroryrroyrooobovrybbrobyrobrroryyrryoybrrryovvryrrbovbbovbbybyrvvorovboroyryvbvvvyobbrbbvyoovbvvvborybrbyyroobyvoovvoyyyvrovrororvovbbyrbybbbbyobborvvbyooryrvbrvroovrrbvvyyvyovryvyvbybvrrrbyrobrvvoboryybrrbrborvvvyyyrorbyrrrobyvbrrbbyroobrybrybyobyovyrobyrrbybrbrbvvbrbrbyrrvrbyvvvvrobbbybyrobryobovryyrybbvoryyrooybrvoyrrvoybybrvbbbrbrbrrrbrrbbrbybbrvvvybyvroyyrryybrrrryorbobbrrrvbrbbbbboyrrvobyyyobvvoovyobrooyrvbyvor";

// part 1

/* const go_trough = (w, p) => {
  return p.split("").reduce((x, y) => {
    let f = w.indexOf(y, x.pos);

    if (f === -1) f = w.indexOf(y);

    const dist = (f - x.pos + w.length) % w.length || w.length;

    return {
      pos: f,
      c: x.c + dist
    };
  }, { pos: 0, c: 0 }).c;
};
*/ 

// part 2


const go_trough = (w, p) => {
  return p.split("").reduce((x) => {
    let best = 0;
    let color = "";

    w.split("").forEach((y, i) => {
      if (x.count[y] > 0) {
        const dist = (i - x.pos + 6) % 6 || 6;

        if (dist > best) {
          best = dist;
          color = y;
        }
      }
    });

    x.count[color]--;
    x.pos = way.indexOf(color);
    x.c += best;

    return x;
  }, {
    pos: 0,
    c: 0,
    count: Object.fromEntries(
      w.split("").map(y => [y, p.split("").filter(x => x === y).length])
    )
  }).c;
};


console.log(go_trough(way, path));
