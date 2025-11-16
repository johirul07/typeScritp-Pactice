//? Inheritance mane hoche poitik somporti mane babar kase chele pay

class Student {
  name: string;
  age: number;
  address: string;

  constructor(name: string, age: number, address: string) {
    this.name = name;
    this.age = age;
    this.address = address;
  }

  getSleep(numOfHour: number) {
    console.log(`${this.name} eto ${numOfHour} gonta gumay`); //!ekhone numOfHour eita hono baire property tai this hobe na
  }
}

const student1 = new Student("shahid", 20, "gulshan");

student1.getSleep(15);
