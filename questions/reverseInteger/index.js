/** Reverse the ordering of the numbers of a given integer.
 *
 * @example
 * reverseInt(4321) === 1234
 * reverseInt(100) === 1
 * reverseInt(-641) === -146
 * reverseInt(-50) === -5
 */

const reverseInteger = (num) => {
  const reversed = parseInt(num.toString().split('').reverse().join(''));
  return reversed * Math.sign(num);
};

//parseInt converts a string into an integer
//Math.sign returns the sign of an integer, no matter the number.

//This is the string manipulation method
//You change the number into a string, reversing its characters, and then converting it back to an integer.



function reverseIntegerMath(num) {
  let reversed = 0;
  let absNum = Math.abs(num);
  while (absNum > 0) {
    reversed = (reversed * 10) + (absNum % 10);
    absNum = Math.floor(absNum / 10);
  }
  return reversed * Math.sign(num);
}

//This is the Mathematical Method
//it uses the absolute value of an integer, and avoids converting it into a string

module.exports = reverseInteger;
