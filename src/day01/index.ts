import run from "aocrunner";

const parseInput = (rawInput: string) =>
  rawInput
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map(Number);

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);

  const counts: Record<number, number> = {};
  input.forEach((id) => (counts[id] = (counts[id] ?? 0) + 1));

  return Object.entries(counts)
    .map(([id, count]) => ({
      id: Number(id),
      count,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 3)
    .map(({ id }) => id)
    .reduce((product, curr) => product * curr, 1);
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);

  const counts: Record<number, number> = {};
  input.forEach((id) => (counts[id] = (counts[id] ?? 0) + 1));

  return Object.entries(counts)
    .map(([id, count]) => ({
      id: Number(id),
      count,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(-3)
    .map(({ id }) => id)
    .reduce((product, curr) => product * curr, 1);
};

run({
  part1: {
    tests: [
      {
        input: `
          57
          57
          55
          57
          76
          78
          57
          45
          43
          78
          43
          76
          43
          78
          57
          45
          57
          76
          43
          43
          76
        `,
        expected: 186276,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      // {
      //   input: ``,
      //   expected: "",
      // },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
