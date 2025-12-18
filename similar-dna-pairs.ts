// Similar DNA Pairs
// FULLTIME

// A DNA sequence is represented by a string of lowercase letters. Given a pair of DNA sequences, if the scientist is able to remove any number of a letter in sequence1 and any number of a letter in sequence2 to make the strings anagrams, then the sequences are similar.

// Given n pairs of DNA sequences, for each pair, attempt to find if they are similar. Return a list of boolean values where boolean[i] indicates for the i'th pair.

// Function Description

// Complete the function getSequence in the editor below.

// getSequence has the following parameter(s):
// String dna[n][2] : the pairs of DNA sequences.

// Returns

// boolean[n] : 'true' if the pair is special, and 'false' otherwise

// Example 1 :

// Input: dna = [["safddadfs", "famafmss"]]
// Output: [true]
// Explanation:
// The strings are anagrams after removing all the occurrences of character 'd' from s and character 'm' from t. Return [True].
// Note: It is not required that all instances of a character be removed. For example, given 'aab' and 'ba', one 'a' can be removed from 'aab' to leave 'ab'.

// Example 2 :

// Input: dna = [["abcee", "acdeedb"], ["sljffsajej", "sljsje"]]
// Output: [true, false]
// Explanation:
// For pair 1, remove 'b' from the second string and leave the first string untouched.
// For pair 2, dna1 contains 'f' and 'a' which are not in dna2. They cannot be anagrams after removing only a character from dna1.

// Constraints:
// 1 <= n <= 10
// 1 <= length of dna[i][0], dna[i][1] <= 10000.
// The strings in dna1 and dna2 consist of lowercase English letters only.

// Answer: O(n*m^2)

function removeLetters(dna: string, targetLetter: string): string {
  const removedLetters = dna.split(targetLetter).join("");

  return removedLetters;
}

function getSequence(dnaPairs: string[][]): boolean[] {
  const answer = [];

  for (let i = 0; i < dnaPairs.length; i++) {
    const dnaPair = dnaPairs[i];

    let [leftDna, rightDna] = dnaPair;
    let leftDiffCount = 0;
    let rightDiffCount = 0;

    while (true) {
      let letter = leftDna[0] || rightDna[0];

      if (!letter) {
        break;
      }

      let leftDnaRemoved = removeLetters(leftDna, letter);
      let rightDnaRemoved = removeLetters(rightDna, letter);

      let leftRemovedCount = leftDna.length - leftDnaRemoved.length;
      let rightRemovedCount = rightDna.length - rightDnaRemoved.length;

      if (leftRemovedCount > rightRemovedCount) {
        leftDiffCount++;
      } else if (rightRemovedCount > leftRemovedCount) {
        rightDiffCount++;
      }

      leftDna = leftDnaRemoved;
      rightDna = rightDnaRemoved;
    }

    answer.push(leftDiffCount <= 1 && rightDiffCount <= 1);
  }

  return answer;
}

// i = 0; letter = a; countL = 1; countR = 1; result = bcee, cdeedb
// i = 1; letter = b; countL = 1; countR = 1; result = cee, cdeed
// i = 1; letter = c; countL = 1; countR = 1; result = ee, deed
// i = 2; letter = e; countL = 2; countR = 2; result = '', dd
// i = 3; letter = d; countL = 0; countR = 2; result = hasOneLetterDiff = true

console.log(
  getSequence([["safddadfs", "famafmss"]]), // [true]
  getSequence([
    ["abcee", "acdeedb"],
    ["sljffsajej", "sljsje"],
  ]), // [true, false]
  getSequence([["abce", "abdeedb"]]) // [false]
);
