// static

class counter{
   static count: number = 0;
    static increment(){
        return ( counter.count = counter.count + 1)
    }
    static decrement(){
        return (counter.count = counter.count - 1)
    }
}

const instance1 = new counter();// ekta memory

// console.log(instance1.increment())
// console.log(instance1.increment())
// console.log(instance1.increment())

// const instance2 = new counter() // different memory
// console.log(instance1.increment())
// console.log(instance1.increment())

console.log(counter.increment())