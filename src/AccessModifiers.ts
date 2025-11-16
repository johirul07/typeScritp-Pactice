class BankAccount {
  
     readonly userId: number;
     username: string;
    private userBalance: number;

  constructor(userId: number, userName: string, userBalance: number) {
    this.userId = userId;
    this.username = userName;
    this.userBalance = userBalance;
  }

  addBalance(balance : number) {
    this.userBalance += balance;
  }

}

class StudentBankAccount extends BankAccount{
  
}

const xAccount  = new BankAccount(111, "shahid", 1000);

xAccount.addBalance(750);

console.log(xAccount);
