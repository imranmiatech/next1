//getter

//setter

class Bankaccount {
   public readonly userId: number;
   public userName: string;
   private userBalance: number;

    constructor (userId: number, userName: string, userBalance: number) {
        this.userId = userId;
        this.userName = userName;
        this.userBalance = userBalance;
    }
// balance ke set kortase

    // addBalance (balance: number){
    //     this.userBalance = this.userBalance + balance
    // }

// setter use
set addBalance(amount: number){
  (this.userBalance = this.userBalance + amount)
}

// get balance
// getBalance(){
//     return this.userBalance;
// }
// getter use
get getBalance(){
  return  this.userBalance
}
}


const imranAccounts = new Bankaccount(111, "Imran", 100)
// imranAccounts.addBalance(100)
// imranAccounts.addBalance(10)
// console.log(imranAccounts.getBalance());// function call korte hocce

// imranAccounts.getBalance
imranAccounts.addBalance = 100
console.log(imranAccounts)