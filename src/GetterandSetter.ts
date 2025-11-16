class BankAccount {
  readonly userId: number;
  username: string;
  private userBalance: number;

  constructor(userId: number, userName: string, userBalance: number) {
    this.userId = userId;
    this.username = userName;
    this.userBalance = userBalance;
  }

  //   setter ues

  set addBalance(amount: number) {
    this.userBalance += amount;
  }

  // gette use kore get korte cai

  get getBalance() {
    return this.userBalance;
  }
}

const xAccount = new BankAccount(111, "shahid", 1000);

console.log(xAccount);

xAccount.addBalance = 100;
xAccount.addBalance = 700;
