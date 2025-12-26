/*const header=document.getElementsByClassName("head");
console.log('header');

 const navs=document.getElementsByTagName("nav");
console.log('navs');
*/
class car{
   constructor(model ,price){


this.model=model;
this.price=price;
}
getModel(){
return this.model; }
getPrice(){
return this.price; }
}
let c1=new car('toyota','20,000');
let c2=new car('Landcruzer','450,000');
let c3=new car ('Asuzu','2,000,000');

console.log(c1.getModel(),c1.getPrice());
console.log(c2.getModel(),c2.getPrice());
console.log(c3.getModel(),c3.getPrice());

console.log(c1.getModel(),c1.getPrice());
console.log(c2.getModel(),c2.getPrice());
console.log(c3.getModel(),c3.getPrice());


class Animal{
eat(){
console.log(`${this.name} is eating`);
}
}
class Dog extends Animal{
constructor(name){
super();
this.name;}

bark(){
console.log(`${this.name} is barking`);
}}
const dog=new Dog('Max');
dog.eat();
dog.bark();

class Shape{
calculateArea(){
throw new Error('Method not implement.');
}
}
class Rectangle extends Shape{
constructor(width, height){
super();
this.width=width;
this.height=height;}
calculateArea(){
return this.width*this.height;
}
}
class square extends Shape{
constructor(length){
super();
this.length=length;
}
calculateArea(){
return this.length*this.length;
}}
class circle extends Shape{
constructor(radius){
super();
this.radius=radius;
}
calculateArea(){
return Math.PI*this.radius*this.radius;}
}
const shapes=[new Rectangle(6,30),new circle(8),new square(45)];
shapes.forEach(Shape=>console.log(Shape.calculateArea()));
shapes.forEach(Shape=>console.log(Shape.calculateArea()));

