export class Roulete {
  instance = null;

  values = [
    { numero: 0, color: "green" },
    { numero: 1, color: "red" },
    { numero: 2, color: "black" },
    { numero: 3, color: "red" },
    { numero: 4, color: "black" },
    { numero: 5, color: "red" },
    { numero: 6, color: "black" },
    { numero: 7, color: "red" },
    { numero: 8, color: "black" },
    { numero: 9, color: "red" },
    { numero: 10, color: "black" },
    { numero: 11, color: "black" },
    { numero: 12, color: "red" },
    { numero: 13, color: "black" },
    { numero: 14, color: "red" },
    { numero: 15, color: "black" },
    { numero: 16, color: "red" },
    { numero: 17, color: "black" },
    { numero: 18, color: "red" },
    { numero: 19, color: "red" },
    { numero: 20, color: "black" },
    { numero: 21, color: "red" },
    { numero: 22, color: "black" },
    { numero: 23, color: "red" },
    { numero: 24, color: "black" },
    { numero: 25, color: "red" },
    { numero: 26, color: "black" },
    { numero: 27, color: "red" },
    { numero: 28, color: "black" },
    { numero: 29, color: "black" },
    { numero: 30, color: "red" },
    { numero: 31, color: "black" },
    { numero: 32, color: "red" },
    { numero: 33, color: "black" },
    { numero: 34, color: "red" },
    { numero: 35, color: "black" },
    { numero: 36, color: "red" }
  ];

  constructor() { }

  static getInstance() {
    if (this.instance == null) {
      this.instance = new Roulete();
    }

    return this.instance;
  }

  spin() {
    return this.values[Math.floor(Math.random() * this.values.length)];
  }
}