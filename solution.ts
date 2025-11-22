
type cracter = string | number | boolean;


const formatValue = (value: cracter)=> {
    if (typeof value === 'string') {
        return value.toUpperCase(); 
    } else if (typeof value === 'number') {
        return value * 10; 
    } else if (typeof value === 'boolean') {
        return !value; 
    }
   
}
console.log(formatValue('hello')); 
console.log(formatValue(5)); 
console.log(formatValue(true)); 

///////////problem 2/////////////

const stringArray: string[] = ["Imran", "Ihan", "Hasi", "Emon", "Tusan", "Tusi"]

const numArray: number[] = [1,2,3,4,5,6]

const str: string = "Hello Mr."
type value = string | number | string[] | number[]
const getLength = (value: value) =>{
    if(typeof value === 'string'){
        return value.length;
    } else if(Array.isArray(value)){
        return value.length;
    }
}

console.log(getLength(str))
console.log(getLength(stringArray))
console.log(getLength(numArray))


////Problem 3///////

class Person {
    name: string;
    age: number;
    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
    getDetails(): string {
        return `Name: ${this.name}, Age: ${this.age}`;
    }
}


const person1 = new Person('Imran Mia', 25);
const person2 = new Person('Ihan Arraf', 3);
console.log(person1.getDetails()); 
console.log(person2.getDetails()); 

//////Problem 4//////////

interface Item {
    title: string;
    rating: number;
}

const filterByRating = (items: Item[]) : Item[] => {
    return items.filter(items => items.rating >= 4)
}

const books = [
  { title: 'Book Imran', rating: 4.5 },
  { title: 'Book Ihan', rating: 3.2 },
  { title: 'Book Hasi', rating: 5.0 },
  { title: 'Book Tusi', rating: 4.5 },
  { title: 'Book Emon', rating: 3.2 },
  { title: 'Book Tusan', rating: 5.0 },
  { title: 'Book HasiKasi', rating: 4.5 },
  { title: 'Book TusiKusi', rating: 3.2 },
  { title: 'Book Tusanbusan', rating: 5.0 },
];

console.log(filterByRating(books));


////// problem 5 ///////

interface User {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
}

const filterActiveUsers = (users: User[]) : User[] => {
    return users.filter(users => users.isActive)
}

const users = [
  { id: 1, name: 'Imran', email: 'rakib@example.com', isActive: true },
  { id: 2, name: 'Ihan', email: 'asha@example.com', isActive: false },
  { id: 3, name: 'Tusan', email: 'rumi@example.com', isActive: true },
];

console.log(filterActiveUsers(users))


////// problem 6 ///////

interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}


const  printBookDetails = (book: Book): void =>{
  const availability = book.isAvailable ? 'Yes' : 'No';
  console.log(`Title: ${book.title}, Author: ${book.author}, Published: ${book.publishedYear}, Available: ${availability}`);
}


const myBook: Book = {
  title: 'The Great Gatsby',
  author: 'F. Scott Fitzgerald',
  publishedYear: 1925,
  isAvailable: true,
};

printBookDetails(myBook);


////// problem 7 ///////

const array1: number[] = [1,2,3,4,5,6]
const array2: number[] = [3,7,4,9,5,10]

const newArray = (array1: number[], array2: number[]) : number[] => {
    return [...new Set([...array1, ...array2])];
}

console.log(newArray(array1, array2));



// problem 8 ///

interface Product {
  name: string;
  price: number;
  quantity: number;
  discount?: number; 
}

const calculateTotalPrice = (products: Product[]): number => {
  return products.reduce((total, product) => {
    const productTotal = product.price * product.quantity;
    const discountAmount = product.discount ? (product.discount / 100) * productTotal : 0;
    return total + (productTotal - discountAmount);
  }, 0);
};
const products = [
  { name: 'NextLevel', price: 6500, quantity: 1300 },
  { name: 'Prition', price: 6500, quantity: 200, discount: 10 },
  { name: 'Full-stack-development', price: 5500, quantity: 300, discount: 20 },
];

console.log(calculateTotalPrice(products)); 
