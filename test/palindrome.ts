

function palindrome(value : string | number): boolean {

    const str = String(value);
    let actual = "";
    let i = str.length - 1;

    while(i>=0) {

        actual += str[i];
        i--;

    }
    return str === actual;
}

console.log(`the result for "racecar" is ${palindrome("racecar")}`); // Output: true
console.log(`the result for "hello" is ${palindrome("hello")}`); // Output: false
console.log(`the result for 12321 is ${palindrome(12321)}`); // Output: true
console.log(`the result for 12345 is ${palindrome(12345)}`); // Output: false