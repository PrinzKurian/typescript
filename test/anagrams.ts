function anagrams(str1: string, str2: string): boolean{

    
    if(str1.length !== str2.length) {
        return false;
    }

    const sortedStr1 = str1.split('').sort().join('');
    const sortedStr2 = str2.split('').sort().join('');

    return sortedStr1 === sortedStr2;
}

console.log(`the strings "listen" and "silent" are anagrams: ${anagrams("listen", "silent")}`); // Output: true
console.log(`the strings "hello" and "world" are anagrams: ${anagrams("hello", "world")}`);
console.log(`the strings "evil" and "vile" are anagrams: ${anagrams("evil", "vile")}`); // Output: true
