const str = "hello world";

function toTitleCase(s) {
  return s
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

const titleCased = toTitleCase(str);
console.log(titleCased); // Output: Hello World

/*
Some JavaScript string-based interview questions:

1. How do you reverse a string in JavaScript?
2. How can you check if a string is a palindrome?
3. How do you count the number of vowels in a string?
4. How do you find the longest word in a sentence?
5. How can you remove duplicate characters from a string?
6. How do you check if two strings are anagrams?
7. How do you capitalize the first letter of each word in a string?
8. How do you replace all occurrences of a substring in a string?
9. How do you check if a string contains only digits?
10. How do you trim whitespace from both ends of a string?
*/

// Example of reversing a string
function reverseString(s) {
  return s.split("").reverse().join("");
}
// Reverse a string without using built-in functions
function reverseStringManual(s) {
  let reversed = "";
  for (let i = s.length - 1; i >= 0; i--) {
    reversed += s[i];
  }
  return reversed;
}

console.log(reverseStringManual(str)); // Output: dlrow olleh

// Count the number of vowels in a string
function countVowels(s) {
  const vowels = "aeiouAEIOU";
  let count = 0;
  for (let char of s) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}

console.log(countVowels(str)); // Output: 3

// Find the longest word in a sentence
function findLongestWord(s) {
  const words = s.split(" ");
  let longest = "";
  for (let word of words) {
    if (word.length > longest.length) {
      longest = word;
    }
  }
  return longest;
}

console.log(findLongestWord(str)); // Output: hello or world

// remove duplicate charaters from string without using Set
function removeDuplicates(s) {
  let result = "";
  for (let char of s) {
    if (!result.includes(char)) {
      result += char;
    }
  }
  return result;
}

console.log(removeDuplicates(str)); // Output: helo wrd
