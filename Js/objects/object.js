 // 1. How do you create an object in JavaScript?
const person = {
    name: "Alice",
    city: "London",
    age: 30,
    hobby: "Reading"
};

// 2. How do you access and update properties of an object?
console.log(person.name); // Access: Alice
person.age = 31; // Update
console.log(person.age); // 31

// 3. What is the difference between dot notation and bracket notation?
console.log(person.city); // Dot notation: London
console.log(person["hobby"]); // Bracket notation: Reading

// 4. How do you iterate over the keys and values of an object?
for (let key in person) {
    console.log(key, person[key]);
}
// or
Object.entries(person).forEach(([key, value]) => {
    console.log(key, value);
});

// 5. How can you clone or copy an object?
const clone1 = Object.assign({}, person);
const clone2 = { ...person };
console.log(clone1, clone2);

// 6. How do you merge two or more objects?
const extra = { country: "UK", hobby: "Music" };
const merged = { ...person, ...extra };
console.log(merged);

// 7. What is object destructuring?
const { name, city } = person;
console.log(name, city); // Alice London

// 8. How do you check if a property exists in an object?
console.log("age" in person); // true
console.log(person.hasOwnProperty("city")); // true

// 9. What is the difference between a shallow copy and a deep copy?
const shallow = { ...person };
const deep = JSON.parse(JSON.stringify(person)); // Deep copy (for simple objects)
console.log(shallow, deep);

// 10. How do you delete a property from an object?
delete person.hobby;
console.log(person);

// 11. What are getters and setters in JavaScript objects?
const obj = {
    _val: 1,
    get val() {
        return this._val;
    },
    set val(x) {
        this._val = x;
    }
};
console.log(obj.val); // 1
obj.val = 5;
console.log(obj.val); // 5

// 12. What is the prototype chain?
// Example:
function Animal() {}
Animal.prototype.speak = function() { return "sound"; };
const dog = new Animal();
console.log(dog.speak()); // sound

// 13. How do you prevent modification of an object?
const frozen = Object.freeze({ a: 1 });
frozen.a = 2;
console.log(frozen.a); // 1

// 14. What is the difference between Object.keys(), Object.values(), and Object.entries()?
console.log(Object.keys(person));   // ["name", "city", "age"]
console.log(Object.values(person)); // ["Alice", "London", 31]
console.log(Object.entries(person));// [["name","Alice"],["city","London"],["age",31]]

// 15. How do you convert an object to a JSON string and back?
const jsonStr = JSON.stringify(person);
console.log(jsonStr);
const objFromJson = JSON.parse(jsonStr);
console.log(objFromJson);