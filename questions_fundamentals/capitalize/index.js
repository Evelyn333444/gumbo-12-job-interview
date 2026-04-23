/** Given a sentence, capitalize the first letter of each word and 
 * return the capitalized sentence.
 *
 * @example
 * capitalize('coding is awesome') === 'Coding Is Awesome'
 * capitalize('a green apple') === 'A Green Apple'
 * capitalize('i love frontend simplified') === 'I Love Frontend Simplified'
 */

//Array Methods
//This method splits the sentence into an array of words, transforms each one, and joins them back together
function capitalize (variable) {
const result = variable
.split(' ')
.map(word => word.charAt(0).toUpperCase() + word.slice(1))
.join(' ');
return result;
}

module.exports = capitalize ;


function capitalizeWords(str) {
  // \b matches word boundaries; 
  // \w matches the first character of each word
  return str.replace(/\b\w/g, char => char.toUpperCase());
}
