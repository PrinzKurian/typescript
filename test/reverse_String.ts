

function reverseString(str : string) : string {

    let actual = "";

    let i = str.length - 1;

    while(i>=0) {

        actual += str[i];
        i--;

    }

    return actual;

}

console.log(reverseString("Hello World"));

