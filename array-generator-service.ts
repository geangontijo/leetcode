// Array Generator Service

// Your project team is collaborating with a group of software testers who have requested an array generator service to assist in testing software functionality.
// Problem Statement

// The service takes the following input parameters:

//     arr: An array of n positive integers.
//     state: A string of n characters, where:
//         '1' indicates that the corresponding arr[i] is available for selection.
//         '0' indicates that arr[i] is blocked initially.
//     m: The number of operations to perform.

// Operations

// To generate an integer sequence S, perform exactly m operations as follows:

//     Choose any available arr[i] (where state[i] = '1'). The same element can be chosen multiple times.
//     Append the selected arr[i] to S.
//     Update the state:
//         Any state[i] = '0' where state[i-1] = '1' is changed to '1'.
//         This means that blocked elements adjacent to available ones become available.

// Objective

// Find the lexicographically largest sequence S that can be obtained after exactly m operations.
// Example
// Input

// arr = [10, 5, 7, 6]
// state = "0101"
// m = 2

// Operations
// Step	Available Elements	Chosen Element	Updated State
// 1	{5, 6}	6	"0111"
// 2	{5, 6, 7}	7	"0111"
// Output

// S = [6, 7]

// Since [6, 7] is lexicographically larger than [5, 6] or [5, 5], this is the optimal solution.
// Constraints

//     1 ≤ n ≤ 10^5
//     1 ≤ arr[i] ≤ 10^9
//     1 ≤ m ≤ 10^5
//     state is a binary string of length n.

function generateNewArrayLexographicallyLargestSequence(
  array: number[],
  state: string,
  m: number
): number[] {
  const solution = [];

  for (let i = 0; i < m; i++) {
    let lastLargestElement = null;
    let stateIndexToFlip = [];

    for (let j = 0; j < state.length; j++) {
      const currentState = Number(state[j]);

      if (!currentState) {
        continue;
      }

      const nextStateIndex = j + 1;
      if (!Number(state[nextStateIndex])) {
        stateIndexToFlip.push(nextStateIndex);
      }

      const currentElement = array[j];

      if (!lastLargestElement || lastLargestElement < currentElement) {
        lastLargestElement = currentElement;
      }
    }

    for (const index of stateIndexToFlip) {
      state = state
        .split("")
        .fill("1", index, index + 1)
        .join("");
    }
    console.log({ i, state });

    if (lastLargestElement !== null) {
      solution.push(lastLargestElement);
    }
  }

  return solution;
}

console.log(
  // generateNewArrayLexographicallyLargestSequence([10, 5, 7, 6], "0101", 2),
  generateNewArrayLexographicallyLargestSequence(
    [4, 6, 7, 3, 5, 8],
    "100100",
    3
  )
);
