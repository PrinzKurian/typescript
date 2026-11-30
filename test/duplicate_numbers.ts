function duplicateValues(arr : number[]) : void{

    const map = new Map<number, number>();

    for(const num of arr){
        if(map.has(num)){
            map.set(num, map.get(num)! + 1);
        } else {
            map.set(num, 1);
        }
    }

    for(const [key, value] of map){

        if(value > 1) {
            console.log(`The number ${key} is duplicated ${value} times.`);
        }
    }

}

duplicateValues([1, 2, 3, 4, 5, 1, 2, 3, 6]);