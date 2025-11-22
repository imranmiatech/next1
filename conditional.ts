// conditional type: je type conditional er upor nirvorsheel

type A = null
type B = undefined

type c = A extends number ? true : B extends undefined ? true : false; 


type RichPeoplesVehicled = {
    bike: string;
    car: string;
    ship: string;
}

type checkvehicle<T> = T extends keyof RichPeoplesVehicled ? true : false

type HasBike = checkvehicle<"ship">;