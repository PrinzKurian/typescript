
function countChar(str: string) : void {
    const map =new Map<string, number>();

    for(const char of str){
        if(map.has(char)){
            map.set(char, map.get(char)! + 1);
        }
        else{
            map.set(char, 1);
        }
    }

    for(const [key, value] of map){

        console.log(`The character ${key} occurs ${value} times.`);
    }
}

countChar("HelloWorld");