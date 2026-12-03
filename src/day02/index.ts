import run from "aocrunner";

const COLORS = "-oygbvr";

const parseInput = (rawInput: string) =>
  rawInput.split("").map((c) => {
    const value = COLORS.indexOf(c);
    if (value === -1) throw new Error("Unknown input character");
    return value + 1;
  });

const part1 = (rawInput: string) => solve(parseInput(rawInput));

const part2 = (rawInput: string) =>
  solve(parseInput(rawInput).sort((a, b) => b - a));

const solve = (array: number[]) =>
  array.reduce((prev, curr) => prev + ((curr - (prev % 6) + 5) % 6 || 6), 0);

run({
  part1: {
    tests: [
      {
        input: `obbvb`,
        expected: 16,
      },
      {
        input: `roygbv`,
        expected: 11,
      },
      {
        input: `vbgyor`,
        expected: 30,
      },
      {
        input: `vvvvvv`,
        expected: 35,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `rybryb`,
        expected: 32,
      },
      {
        input: `vrvbvg`,
        expected: 33,
      },
      {
        input: `groovyyoyo`,
        expected: 55,
      },
      {
        input: `roygbvroygbvroygbv`,
        expected: 103,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
