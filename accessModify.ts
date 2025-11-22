class BankAccount {
   public readonly userId: number;
   public userName: string;
   protected userBalance: number;

    constructor (userId: number, userName: string, userBalance: number) {
        this.userId = userId;
        this.userName = userName;
        this.userBalance = userBalance;
    }

    addBalance (balance: number){
        this.userBalance = this.userBalance + balance
    }
}

class studentBankAccount extends BankAccount {
    test(){
        this.userBalance
    }
}

const imranAccount = new BankAccount(111, "Imran", 100)
imranAccount.addBalance(100)
console.log(imranAccount)