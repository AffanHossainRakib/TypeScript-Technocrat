// Problem 1: Filter Even Numbers
const filterEvenNumbers = (arr: number[]): number[] =>
  arr.filter((n) => n % 2 === 0);

// Problem 2: Reverse a String
const reverseString = (s: string): string => s.split("").reverse().join("");

// Problem 3: Check if a String or Number
type StringOrNumber = string | number;

const checkType = (value: StringOrNumber): string => {
  return typeof value === "string" ? "String" : "Number";
};

// Problem 4: Get Property Value
const getProperty = <T, K extends keyof T>(obj: T, key: K): T[K] => obj[key];

// Problem 5: Toggle Read Status of a Book
interface Book {
  title: string;
  author: string;
  publishedYear: number;
}

const toggleReadStatus = (book: Book): Book & { isRead: boolean } => ({
  ...book,
  isRead: true,
});

// Problem 6: Student Class with Inheritance
class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

class Student extends Person {
  grade: string;

  constructor(name: string, age: number, grade: string) {
    super(name, age);
    this.grade = grade;
  }

  getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
}

// Problem 7: Get Intersection of Two Arrays
const getIntersection = (a: number[], b: number[]): number[] => {
  const setB = new Set(b);
  return [...new Set(a.filter((x) => setB.has(x)))];
};
