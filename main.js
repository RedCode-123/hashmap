"use strict";
import { HashMap } from './hashMap.js';


let myHashMap = new HashMap();
console.log(myHashMap.set("Rama", 40));
console.log(myHashMap.set("Rama", 50));
console.log(myHashMap.set("Rama", 1000));
console.log(myHashMap.set("Sita", "Testing"));
console.log(myHashMap.set("Sita", "Eder"));
console.log(myHashMap.set("Otro", 123));


console.log(myHashMap.get("Rama"));
console.log(myHashMap.get("Sita"));
console.log(myHashMap.get("Otro"));
console.log(myHashMap.get(".sdlsdmf"));

console.log(myHashMap.remove("Otro"));
