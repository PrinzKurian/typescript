
//100% Abstraction is achieved in TypeScript using interfaces. Interfaces are used to define the structure of an object, and classes can implement these interfaces to provide concrete implementations of the defined methods. In this example, we have three interfaces representing different medical services in the US, UK, and India. The `FortisHospital` class implements all three interfaces, providing specific implementations for each method defined in the interfaces.

interface WHO{
    covidVaccine(): void;
}

interface USMedical extends WHO{

    minfee: number;
    physio(): void;
    cardiology(): void;
    emergencyServices(): void;
}

interface UKMedical extends WHO{
    eNT(): void;
    oncology(): void;
    emergencyServices(): void;
}

interface IndianMedical extends WHO{
    pediatrics(): void;
    dental(): void;
    gastroenterology(): void;
    emergencyServices(): void;
}

class FortisHospital implements USMedical, UKMedical, IndianMedical{

    minfee: number = 10;

    covidVaccine(): void{
        console.log('Fortis Hospital - Covid Vaccine');
    }

    //Common method of all the interfaces
    emergencyServices(): void{
        console.log('Fortis Hospital - Emergency Services');
    }

    physio(): void{
        console.log('Fortis Hospital - Physio');
    }   
    cardiology(): void{
        console.log('Fortis Hospital - Cardiology');
    }
    eNT(): void{
        console.log('Fortis Hospital - ENT');
    }
    oncology(): void{
        console.log('Fortis Hospital - Oncology');
    }
    pediatrics(): void{
        console.log('Fortis Hospital - Pediatrics');
    }   
    dental(): void{
        console.log('Fortis Hospital - Dental');    
    }

    gastroenterology(): void{
        console.log('Fortis Hospital - Gastroenterology');
    }  
    
    //Individual methods of the class
    medicalTest(): void{
        console.log('Fortis Hospital - Medical Test');
    }

}

//cannot create the object of interface, but we can create the object of class which implements the interface
let f1: FortisHospital = new FortisHospital();
f1.cardiology();
f1.eNT();   
f1.emergencyServices();
f1.medicalTest();
f1.pediatrics();
f1.dental();
f1.gastroenterology();
f1.physio();
f1.oncology();
f1.covidVaccine();

//top casting: we can create the object of class and assign it to the interface reference variable

let us: USMedical = new FortisHospital();
us.cardiology();
us.emergencyServices();
us.physio();