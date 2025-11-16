class Person {
  name: string;

  constructor(name: string) {
    this.name = name;
  }

  getSleep(numberOfHour: number) {
    console.log(`${this.name} doinik ${numberOfHour} ghonta gumay kore`);
  }
}

class Student extends Person {
  constructor(name: string) {
    super(name);
  }

  doStudy(numberOfHour: number) {
    console.log(`${this.name} doinik ${numberOfHour} ghonta study kore`);
  }
}

class Teacher extends Person {
  constructor(name: string) {
    super(name);
  }

  takeClass(numberOfHour: number) {
    console.log(`${this.name} doinik ${numberOfHour} ghonta class ney`);
  }
}

const getUserInfo = (user: Person) => {
  if (user instanceof Student) {
    return user.doStudy(10);
  } else if (user instanceof Teacher) {
    return user.takeClass(5);
  } else {
    return user.getSleep(8);
  }
};



const student1 = new Student("shahid");
const teacher1 = new Teacher("Rahim");

console.log(getUserInfo(student1));
