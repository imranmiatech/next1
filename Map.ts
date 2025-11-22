// mapped

// map

// const arrayOfNum: number[] = [1, 4, 6];

// const arrayOfstring: string[] = ["1", "2", "3"];

// // const arrayOfstringUsingMap: string[] = arrayOfNum.map((num) => num.toString()); // Added parentheses to call the toString method

// console.log(arrayOfstringUsingMap);


// const user = {
//     id: 222
// }

// type AreaOfNum = {
//     height: number;
//     width: number;
// }


// type height = AreaOfNum ["height"]

// type AreaOfString = {
//     height: string;
//     width: string
// }

type Area<T> = {
    [key in keyof T]: T[key];
}

const area1: Area<{height: string, width: string}> = {
    height: "22",
    width: "33"
}