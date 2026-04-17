/** Return true if a given string is a palindrome and return false if it
 * is not. Palindromes are strings that form the exact same string when reversed.
 * Make sure to include spaces and punctuation when determining if the given
 * string is a palindrome.
 *
 * @example
 * palindrome('abba') === true
 * palindrome('abcba') === true
 * palindrome('frontend') === false
 */

const palindrome = (str) => {
   const cleanStr = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  return cleanStr === cleanStr.split('').reverse().join('');
};

//The method above is called the built-in method, which reverses the string and compares it with the original.
//it is concise but less memory-efficient for large strings because it creates new arrays and strings.


const palindrome = (str) => {
    str.split("").every((char, index) => {
        return char === str[str.length - 1 - index]
    })
};

//The method above is called the every method.
//It checks the first element with the last, all the way to the middle, to see if everyhting matches.


const palindrome = (str) => {
    const s = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  let left = 0, right = s.length - 1;
  while (left < right) {
    if (s[left] !== s[right]) return false;
    left++;
    right--;
  }
  return true;
}

//The method above is called the two-pointer method.
//This method compares characters from both ends moving inward


const palindrome = (str) => {
    const middle = Math.floor(str.length/2);
    for (let i = 0; i < middle; ++i) {
        const oppositeIndex = str.length - 1 - i;
        if (str[i] !== str[oppositeIndex]) {
            return false;
        }
    }
  return true;
}

module.exports = palindrome;
