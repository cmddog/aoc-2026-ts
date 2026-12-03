import run from "aocrunner";

const parseInput = (rawInput: string) =>
  rawInput.split("\n").map((line) => line.split("").map((c) => c === "#"));

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);
  let sum = 0;
  input.forEach((line, y) => {
    line.forEach((maybeTree, x) => {
      if (maybeTree) {
        for (let x2 = x + 1; x2 < line.length; x2++) {
          const y2 = y + (x2 - x);
          if (y2 >= input.length) break;
          if (input[y][x2] && input[y2][x] && input[y2][x2]) sum++;
        }
      }
    });
  });
  return sum;
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);
  let sum = 0;
  input.forEach((line, y) => {
    line.forEach((maybeTree, x) => {
      if (maybeTree) {
        for (let y2 = y; y2 <= y + x; y2++) {
          if (y2 >= input.length) break;
          for (let x2 = x + 1; x2 < line.length; x2++) {
            const dx = x2 - x;
            const dy = y2 - y;
            if (y2 + dx >= input.length) break;
            if (
              input[y2][x2] &&
              input[y2 + dx][x2 - dy] &&
              input[y + dx][x - dy]
            )
              sum++;
          }
        }
      }
    });
  });
  return sum;
};

run({
  part1: {
    tests: [
      {
        input: `
          #...#
          .....
          .....
          .....
          #...#
         `,
        expected: 1,
      },
      {
        input: `
          .#..#
          .....
          .....
          .#..#
          .....
         `,
        expected: 1,
      },
      {
        input: `
          .....
          .....
          .##..
          .##..
          .....
         `,
        expected: 1,
      },
      {
        input: `
          #.###
          .##.#
          ##.##
          .#.#.
          .##.#
         `,
        expected: 1,
      },
      {
        input: `
          #..#
          .##.
          .##.
          #..#
         `,
        expected: 2,
      },
      {
        input: `
          #...#
          .....
          ..#.#
          .....
          #.#.#
         `,
        expected: 2,
      },
      {
        input: `
          #...#..
          .......
          ..#...#
          .......
          #...#..
          .......
          ..#...#
         `,
        expected: 2,
      },
      {
        input: `
          .##..
          .##.#
          .....
          #.##.
          ..##.
         `,
        expected: 2,
      },
      {
        input: `
          #.#.#
          .....
          #.#.#
          .....
          #.#.#
         `,
        expected: 5,
      },
      {
        input: `
          #####
          #####
          #####
          #####
          #####
         `,
        expected: 30,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `
          #...#
          .....
          .....
          .....
          #...#
         `,
        expected: 1,
      },
      {
        input: `
          .#...
          ....#
          .....
          #....
          ...#.
         `,
        expected: 1,
      },
      {
        input: `
          ..#..
          .....
          #...#
          .....
          ..#..
         `,
        expected: 1,
      },
      {
        input: `
          ....#..
          .......
          #......
          .......
          ......#
          .......
          ..#....
         `,
        expected: 1,
      },
      {
        input: `
          #..#..#
          .......
          .......
          #..#..#
          .......
          .......
          #..#..#
         `,
        expected: 6,
      },
      {
        input: `
          ..#....
          ....#..
          .#....#
          ...#...
          #....#.
          ..#....
          ....#..
         `,
        expected: 6,
      },
      {
        input: `
          #.###
          .##.#
          ##.##
          .#.#.
          .##.#
         `,
        expected: 5,
      },
      {
        input: `
          #######
          #######
          #######
          #######
          #######
          #######
          #######
         `,
        expected: 196,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
