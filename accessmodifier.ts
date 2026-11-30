

//public, private, protected - Access modifiers

class User{
    public testing(): void{
        console.log('testing method');
}

    private coding(): void{
        console.log('coding method');
    }

    public doCoing(): void{
        this.coding(); // Works
    }

    protected management(): void{
        console.log('management method');
    }
}


//outside of the class, we can access public methods and properties only
let u1: User = new User();
u1.testing(); // Works

class Employee extends User{

    public working(): void{
        this.testing(); // Works
        this.management(); // Works
        //this.coding(); // Error: Property 'coding' is private and only accessible within class 'User'.
        this.doCoing(); // Works
let e1: Employee = new Employee();
    }   
}

