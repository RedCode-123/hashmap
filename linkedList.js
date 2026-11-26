class Node {
    constructor({value = null, nextNode = null}) {
        this.value = value;
        this.nextNode = nextNode;
    }
}

export class LinkedList {
    #head;
    #tail;
    constructor() {
        this.#head = null;
        this.#tail = null;
    }
 //Aquí vamos a poner los métodos
    append(value) {
        let newObjNode = new Node({value});
        if(!this.#head) {
            this.#head = newObjNode;
        } else if(this.#head && !this.#tail) {
            this.#tail = newObjNode;
            this.#head.nextNode = newObjNode;
        } else if(this.#head && this.#tail) {
            this.#tail.nextNode = newObjNode;
            this.#tail = newObjNode;
        }
        return this;
    }

    prepend(value) {
        let newObjNode = new Node({value});
        if(!this.#head) {
            this.#head = newObjNode;
        } else if(this.#head && !this.#tail) {
            this.#tail = this.#head;
            this.#tail.nextNode = null;
            this.#head = newObjNode;
            this.#head.nextNode = this.#tail;
        }
        else if(this.#head && this.#tail) {
            newObjNode.nextNode = this.#head;
            this.#head = newObjNode;
        }
        return this;
    }

    size() {
        let count = 1;
        let currentValue = this.#head;
        while(true) {
            if(!this.#head) {
                return 0;
            } else if(currentValue.nextNode) {
                count += 1
                currentValue = currentValue.nextNode;
            } else if(currentValue.nextNode === null){
                return count;
            }

        }
    }

    head() {
        if(!this.#head) {
            return undefined;
        }
        return this.#head;
    }

    tail() {
        if(!this.#tail) {
            return undefined;
        }
        return this.#tail;
    }

    at(index) {
        if(typeof(index) === "number") {
            let count = 0;
            let currentValue = this.#head;
            if (index >= 0) {
                while(count < this.size()) {
                    if(!currentValue) {
                        return undefined
                    }
                    if (count === index) {
                        return currentValue.value;
                    }
                    count += 1
                    currentValue = currentValue.nextNode;
                }
            } else if(index < 0){
                return this.at(this.size() + index);
            }
        } else {
            throw new TypeError(`The value: "${index}" it's not a number`);
        }
    }

    pop() {
        if(!this.head) return undefined;
        let previousHeadValue = this.#head.value;
        this.#head = this.#head.nextNode;
        return previousHeadValue;
    }

    contains(value) {
        if(typeof(value) === "string") {
            let current = this.#head;
            while(true){
                if(!this.#head) return undefined;
                if (current.value === value) {
                    return true;
                } else if(current.nextNode === null) {
                    return false;
                }
                current = current.nextNode;
            }
        } else {
            throw new TypeError(`The value: "${value}" it's not a string`);
        }
    }
    // TODO 9.- findIndex(value)
    findIndex(value) {
        if(typeof(value) === "string") {
            let count = 0;
            let current = this.#head;
            while(true){
                if (current.value === value) {
                    return count;
                } else if(!this.#head || current.nextNode === null) {
                    return -1;
                }
                current = current.nextNode;
                count++
            }
        } else {
            throw new TypeError(`The value: "${value}" it's not a string`);
        }
    }
    // TODO 10.- toString()
    toString() {
        if(!this.#head) return "";
        let current = this.#head;
        let acc = "";
        while(true) {
            // console.log(acc);
            if (!current.nextNode !== null) {
                acc = acc + `( ${current.value} ) => `
            }
            if(current.nextNode === null) {
                return `${acc} null`;
            }
            current = current.nextNode;
        }
    }

    insertAt() { // index, value1, value2, ...
        let index = arguments[0];
        // Crear una lista de los valores previos
        let newList = new LinkedList();
        for (let x= 0; x < index; x++) {
            newList.append(this.at(x))
        }
        // insertar los valores
        for (let x= 1; x <arguments.length; x++) {
            newList.append(arguments[x]);
        }
        // crear parte restante
        for (let x= index; x <this.size(); x++) {
            newList.append(this.at(x))
        }
        // console.log(newList.toString());
        return newList;
    }

    removeAt(index){
        if (index > this.size()) {
            throw new RangeError(`Index: ${index} must be less than ${this.size()}`);
        }
        // Crear una lista de los valores previos
        let newList = new LinkedList();
        if (this.size() === 1) {
            return newList;
        }
        for (let x= 0; x < index; x++) {
            newList.append(this.at(x))
        }
        // Agregamos la parte restante
        for (let x= (index+1); x < this.size(); x++) {
            newList.append(this.at(x))
        }
        // console.log(newList.toString());
        return newList;
    }

    replaceAt() { // index, value1, value2, ...
        let index = arguments[0];
        let newListWithoutValue = this.removeAt(index);
        return newListWithoutValue.insertAt(...arguments)

    }
}

// let myList = new LinkedList();
// myList.append("Car");
// myList.append("Dog");
// myList.append("Lion");
// myList.append("Watch");
// myList.append("Ship");
// myList.append("Cow");
// console.log(myList.tail);
// console.log(myList.size());
// console.log(myList.head());
// console.log(myList.tail());
// console.log(myList.at(-3));
// console.log(myList.toString());
// console.log(myList.insertAt(1,"inserted1", "ins2", "ins3"));
// console.log(myList.removeAt(20));
