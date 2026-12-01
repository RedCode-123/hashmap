"use strict";
import { HashMap } from './hashMap.js';


let myHashMap = new HashMap();
console.log(myHashMap.set("Rama", 40));
console.log(myHashMap.set("Rama", 50));
console.log(myHashMap.set("Rama", 1000));
console.log(myHashMap.set("Sita", "Testing"));
console.log(myHashMap.set("Sita", "Eder"));
console.log(myHashMap.set("Otro", 123));


console.log(myHashMap.has("Rama"));
console.log(myHashMap.has("Sita"));
console.log(myHashMap.has("Otro"));
console.log(myHashMap.has(".sdlsdmf"));
