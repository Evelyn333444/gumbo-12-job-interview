/** Given a string, find the character that is used the 
 * maximum number of times.
 *
 * @example
 * maxCharacter('aabbbccd') === 'b'
 * maxCharacter('foo 111123') === '1'
 */

//In this model, we are creating a character map
//A character map shows you how many times a single character is shown.
//Use this every time you need to count how many characters show up and their quantity

const maxCharacter = (str) => {
    //Create a character map

    //Loop over every character in the character map
    //If the value of the character is greater than max
        //Set max to the value
        //Set maxChar to the character
    
        //Return maxChar
};

module.exports = maxCharacter;


function findMaxChar(str) {
  const charMap = {};
  let max = 0;
  let maxChar = '';

  // 1. Create character map
  for (let char of str) {
    charMap[char] = charMap[char] + 1 || 1;
  }

  // 2. Loop over character map to find max
  for (let char in charMap) {
    if (charMap[char] > max) {
      max = charMap[char];
      maxChar = char;
    }
  }

  return maxChar;
}


const str = "Simplified !";
const charMap = {};

for (const char of str) {
    char = 1;
    const count = charMap.get(char);
   charMap [char] = charMap[char] + 1 || 1;
}

for (let keyAndValue of charMap) {
   const [key, value] = keyAndValue;
   console.log(keyAndValue);
}
