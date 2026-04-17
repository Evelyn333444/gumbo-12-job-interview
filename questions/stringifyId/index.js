/** Given an array filled with object ID's, return the
 * list of unique ID's in a string.
 *
 * @example
 * stringifyId([
 *  { id: 1 },
 *  { id: 2 },
 *  { id: 2 },
 *  { id: 3 },
 * ]) === '1, 2, 3'
 *
 * stringifyId([
 *  { id: 'ABC', name: 'David' },
 *  { id: 'abc', name: 'Bragg' },
 *  { id: 'CBA', name: 'Bragg' },
 * ]) === 'ABC, abc, CBA'
 */

//TOP TECH SOLUTION
const stringifyId = (arr) => {
    const idArray = arr.map(obj => obj.id)

    const uniqueIdArray = [...new Set(idArray)];
    //the idArray in the set element removes the duplicate element 

    return uniqueIdArray.join(", ")
}


//BRUTE FORCE SOLUTION
const stringifyId = (arr) => {
    const idArray = arr.map(obj => obj.id);
    const uniqueArray = [];
    let idString = "";

    for (let id of idArray) {
        if (!uniqueArray.includes(id)) {
            uniqueArray.push(id)
        }
    }

    return uniqueArray.join(", ");
        
    };

//1. Convert the array of objects into an array of Ids
//2. Convert the array of Ids into an array of unique Ids
//3. Join the array to create a string of Ids separated by ","

module.exports = stringifyId;
