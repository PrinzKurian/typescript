//Abstract class

//cannot create the object of abstract class, but we can create the object of class which extends the abstract class
//Can have abstract methods and non-abstract methods
//Abstract methods are declared without any implementation, and the derived class must implement them

abstract class Page{

    constructor(){
        console.log('default constructor is called');
    }
    abstract title(): void; //abstract method
    abstract url(): void; //abstract method

    pageLoad(): void{ //non-abstract method
        console.log('Page is loading...');
    }

    footers(): void{ //non-abstract method
        console.log('Page footer is loading...');
    } 
}

class LoginPage extends Page{

    constructor(){
        super(); //calling the constructor of the base class
        console.log('LoginPage constructor is called');
    }
    
    //override can be used to indicate that the method is overriding a method from the base class. not mandatory but good practice to use it
    override title(): void{
        console.log('google login page');
    }

    override url(): void{
        console.log('https://www.google.com/login');
    }

    override pageLoad(): void{
        console.log('Login Page is loaded in 5 seconds');
    }

    doLogin(username: string, password: string): void{
        console.log(username, password,"logged in to the application");

    }
}

let lp: LoginPage = new LoginPage();
lp.title();
lp.url();
lp.pageLoad();
lp.footers();
lp.doLogin("user1", "pass1");
