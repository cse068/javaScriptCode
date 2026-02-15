/**
 * This script processes an array to separate unique and duplicate values.
 * It iterates through the array `a`, and for each element, it checks if the element is already in the `unique` array.
 * If the element is found in the `unique` array, it is added to the `dup` array (duplicates).
 * If the element is not found in the `unique` array, it is added to the `unique` array.
 * Finally, it logs the unique values and duplicate values to the console.
 */
let a = [1, 2, 3, 4, 5, 1, 2, 3];

let dup = [];
let unique = [];

for (let i = 0; i < a.length; i++) {
    if (unique.includes(a[i])) {
        dup.push(a[i]);
    } else {
        unique.push(a[i]);
    }
}

// console.log("Unique values:", unique);
// console.log("Duplicate values:", dup);





a=[
    { name: 'amit', id: 2 }, // index 0
    { name: 'amit', id: 2 }, // index 1
    { name: 'x', id: 1 }     // index 2
  ];

let dupo = [];
let uniqueo = [];

for (let i = 0; i < a.length; i++) {
    if (uniqueo.some(item => item.name === a[i].name && item.id === a[i].id)) {
        dupo.push(a[i]);
    } else {
        uniqueo.push(a[i]);
    }
}

// console.log("Unique values:", uniqueo);
// console.log("Duplicate values:", dupo);




//// Sorting an array of objects by a specific property
let arr = [
    { name: 'amit', id: 2 },
    { name: 'x', id: 1 },
    { name: 'bob', id: 3 }
];

// Sort by name
let sortedByName = [...arr].sort((a, b) => a.name.localeCompare(b.name));
console.log("Sorted by name:", sortedByName);

// Sort by id
let sortedById = [...arr].sort((a, b) => a.id - b.id);
console.log("Sorted by id:", sortedById);
