//Деструктуризация (destructuring) позволяет извлечь из объекта отдельные значения в переменные или константы:
// const user = {
//     name: "Tom",
//     age: 24,
//     phone: "+367438787",
//     email: "tom@gmail.com"
// };
// const {name, email} = user;
// console.log(name);      // Tom
// console.log(email);     // tom@gmail.com
//----------------------------------------------------------- получение значении полей 
// const user = {
//     name: "Tom",
//     age: 24,
//     phone: "+367438787",
//     email: "tom@gmail.com"
// };
// const {name: userName, email: mailAddress} = user;
// console.log(userName);      // Tom
// console.log(mailAddress);   // tom@gmail.com

///--Если переменная/константа при деструктуризации сопоставляется со свойством, который представляет сложный объект,
//  то после деструктуризации эта переменная/константа также будет представлять сложный объект:

// const user = {
//     name: "Tom",
//     age: 24,
//     account: {
//         login: "tom555",
//         password: "qwerty"
//     }
// };
// const {account} = user;
// console.log(account.login);         // tom555
// console.log(account.password);      // qwerty


//Получение оставшихся свойств объекта с помощью rest-оператора
//rest-оператор или оператор ... позволяет получить оставшиеся свойства объекта,
 // которые не сооставлены с переменными/константами, в отдельную переменную/константу:
//  const tom = {
//     name: "Tom",
//     age: 24,
//     phone: "+367438787",
//     email: "tom@gmail.com"
// };
// const {name, age, ...contacts} = tom;
// console.log(name);      // Tom
// console.log(age);       // 24
// console.log(contacts);  // {phone: "+367438787", email: "tom@gmail.com"}
//константа contacts получает все оставшиеся несопоставленные свойства объекта. 

//-------------------- Деструктуризация массивов
// const users = ["Tom", "Sam", "Bob"];
// const [a, b, c] = users;
 
// console.log(a);     // Tom
// console.log(b);     // Sam
// console.log(c);     // Bob

//--------------- Деструктуризация многомерных массивов
// const coordinates = [[1,2,3], [4,5,6], [7,8,9]]; 
// const [  
//     [x1,y1,z1],
//     [x2,y2,z2],  
//     [x3,y3,z3]
// ] = coordinates;

// ----------- Деструктуризация объектов из массивов
// const people = [
//     {name: "Tom", age: 34},
//     {name: "Bob", age: 23},
//     {name: "Sam", age: 32}
// ];
// const [,{name}] = people;
 
// console.log(name);      // Bob

class Persona{
    name="Undefined";
}
class Warrior extends Persona{
    name="Warrior";
}
class Mage extends Persona{
    name="Mage";
}
class Ranger extends Persona{
    name="Ranger";
}

let noclass = new Persona();
let warrior = new Warrior();
let mage = new Mage();
let ranger = new Ranger();

class Character {
    name = "";
    charclass = noclass;
    level = 1;
    strength=1;
    hp=100;
    maxhp=100;

    constructor(name,charclass,level=1,strength=1,hp=100) {
        this.name = name;
        this.charclass=charclass;
        this.level = level;
        this.strength = strength;
        this.hp = hp;
    }
    
    levelup(){
        this.level++;
        this.strength+=this.level;
    }
    heal(){
        this.hp+=40;
        if (this.hp>this.maxhp)
            this.hp=this.maxhp;
    }
    attack(){
        this.hp-=15;
        if (this.hp<0)
            this.hp=0;
    }
}

let chars=[
    new Character("John",warrior),
    new Character("Jane",mage),
    new Character("Jake",ranger),
    new Character("Jack",warrior),
    new Character("Jill",ranger),
]

let filter = "All";

function makeCards(){
    let cards=document.querySelector("#cards");
    let cardlist=document.querySelectorAll("#cards div");
    for (let i = 0; i<cardlist.length;i++)
    {
        cards.removeChild(cardlist[i]);
    }

    for (let i = 0; i<chars.length;i++)
    {
        let card=document.createElement("div");
        let char=chars[i];
        const {name, level, strength,hp,maxhp,charclass} = char;
        card.classList.add(charclass.name);
        if (level>=10)
            card.classList.add("level10");
        card.innerHTML=`
            <b>${name}</b><br>
            Level ${level} ${charclass.name}<br>
            Strength: ${strength}<br>
            ${hp}/${maxhp}HP<br>
            <button id="levelup">Level up</button>
            <button id="heal">Heal</button>
            <button id="attack">Attack</button>
        `
        card.querySelector("#levelup").addEventListener("click", function(e) {
            char.levelup();
            makeCards();
        });
        card.querySelector("#heal").addEventListener("click", function(e) {
            char.heal();
            makeCards();
        });
        card.querySelector("#attack").addEventListener("click", function(e) {
            char.attack();
            makeCards();
        });
        if (filter=="All"||filter==char.charclass.name)
        cards.append(card);
    }
}

filterselect=document.querySelector("#filter");
filterselect.addEventListener("input", function(e) {
    filter=filterselect.value;
    makeCards();
});

makeCards();