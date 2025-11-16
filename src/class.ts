// class = নকশা

// constructor = object তৈরি হলে যে কোড রান হয়

// this.name = object-এর নিজের name

// new Animal() = object তৈরি করা

// dog.name = সেই object-এর data দেখা

// class Animal {
//   name: string;
//   species: string;
//   sound: string;

//   constructor(name: string, species: string, sound: string) {
//     this.name = name;
//     this.species = species;
//     this.sound = sound;
//   }

//   makeSound() {
//     console.log(`The animal is making sound`); ///! eita holo ekta method class mode kono funtion likhle oita ke metho bole
//   }
// }

//? parameter properties

//** ekhon parameter properties buddle use korasi tai ei take short korte pai

class Animal {
  //   name: string;
  //   species: string;
  //   sound: string;

  constructor(
    public name: string,
    public species: string,
    public sound: string
  ) {
    //!dubble use na kore pubilic use kore ekbari likh lei hoy
    // this.name = name;
    // this.species = species;
    // this.sound = sound;
  }

  makeSound() {
    console.log(`The animal is making sound`); ///! eita holo ekta method class mode kono funtion likhle oita ke metho bole
  }
}

const dog = new Animal("dogset Vhai", "dog", "geu geu");

const cat = new Animal("catset Vhai", "cat", "meow meow");

console.log(dog.name);

dog.makeSound();
