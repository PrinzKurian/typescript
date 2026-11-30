

//interface: prototype for the objects and classes
//can not create the object of interface
//only method declaration is allowed in interface

//interface with objects: define the shape of the object/ blueprint of the object

interface User{
    name: string;
    age: number;
    salary?: number;
    readonly compName: string;
    city: string;
    coding(): void;//no method body allowed in interface
    calcSal(): number;
}

let u1: User = {
    name: 'John',
    age: 30,
    compName: 'ABC Pvt Ltd',
    city: 'New York',
    coding(): void{
        console.log(`${this.name} is coding`);
    },
    calcSal(): number{
        return 100000;
    }
}

console.log(u1);
u1.coding();
console.log(u1.calcSal());