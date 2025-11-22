// // keyof: type operator

// type RichPeoplesVehicle = {
//     car: String;
//     bike: string;
//     cng: string;
// }

// type MyVehicle = "bike" | "car" | "cng";
// type MyVehicle2 = keyof RichPeoplesVehicle;


// type User = {
//     id: number;
//     name: string;
//     address: {
//         city: string;
//     }

// }

// // const user = {
// //     id: 22, // key: value
// //     name: "Imran",
// //     address: {
// //         city: "Dha",
// //     },
// // };

// //const myId = user.id;
// //const myId = user['id']


// const getPropertyFromObj = <X>(obj: X, key: keyof X ) => {
//     return obj[key]
// }

// // const result = getPropertyFromObj(user,"name")
// // console.log(result);

// const product = {
//     brand: "HP",
// }
// const student = {
//    id: 123,
//    class: 'four'
// }

// const result2 = getPropertyFromObj(product,"brand")
// console.log(result2);

// const result3 = getPropertyFromObj(student, "class")
// console.log(result3);