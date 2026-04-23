/** Reverse the provided string.
 *
 * @example
 * reverse('david') === 'divad'
 * reverse('frontend') === 'dnetnorf'
 * reverse('Simplified!') === '!deifilpmiS'
 */


//0 - str[i] = d, reversed = 'd' + '' = 'd'
//1 - str[i] = a, reversed = 'a' + 'd' = 'ad'
//2 - str[i] = v, reversed = 'v' + 'a' + 'd' = 'vad'
//3 - str[i] = i, reversed = 'i' + 'v' + 'a' + 'd' = 'ivad'
//4 - str[i] = d, reversed = 'd' + 'i' + 'v' + 'a' + 'd' = 'divad'
const reverseString = (str) => {
let reversed = '';

for (let i = 0; i < str.length; ++ i) {
    reversed = str[i] + reversed;
}
//This is the best way to loop over a string.
return reversed;
};

//'david' => ['d', 'a', 'v', 'i', 'd']
const reverseString = (str) => {
    const arr = str.split
     const reversedArr = arr.reverse();
     return reversedArr.join('');
    //in this nethod, we are splitting it, reversing it, and joining it.
};

//'David' => ['D', 'a', 'v', 'i', 'd']
// a = '', c = 'D' => a = 'D' + '' = 'D'
// a = 'D', c = 'a' => a = 'a' + 'D' = 'aD'
// a = 'ad', c = 'v' => a = 'v' + 'aD' = 'vaD'
// a = 'vaD', c = 'i' => a = 'i' + 'vaD' = 'ivaD'
// a = 'ivaD', c = 'd' => a = 'd' + 'ivaD' = 'divaD'
const reverseString = (str) => {
    return str.split('').reduce((accumulator, currentValue) => {
        return currentValue + accumulator
    }, '')
    }
}

module.exports = reverseString;
