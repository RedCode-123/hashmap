"use strict";
import { HashMap } from './hashMap.js';


let myHashMap = new HashMap();
console.log(myHashMap.set("Rama", 40));
console.log(myHashMap.set("Sita", "Eder"));
console.log(myHashMap.set("Otro", 123));
console.log(myHashMap.set("Ally", 1));
console.log(myHashMap.set("Eder", 40));


console.log(myHashMap.get("Rama"));
console.log(myHashMap.get("Sita"));
console.log(myHashMap.get("Otro"));
console.log(myHashMap.get(".sdlsdmf"));

console.log(myHashMap.length());
