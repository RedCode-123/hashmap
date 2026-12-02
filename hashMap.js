import { LinkedList } from './linkedList.js';
// TODO Implementar la limitación
// if (index < 0 || index >= buckets.length) {
//   throw new Error("Trying to access index out of bounds");
// }

// Crear la clase HashMap
export class HashMap {
    #loadFactor = 0.75;
    #capacity =  16;
    #buckets = new Array(this.#capacity);
    constructor(){
        // console.log(this.#buckets[0]); // undefined
        this.#buckets.fill(null);
    }

    #hash(key) {
        let hashCode = 0;

        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = primeNumber * hashCode + key.charCodeAt(i);
        }

        return hashCode;
    }

    #getBucket(key) {
        // Obtenemos el indice del bucket
        return this.#hash(key) % this.#capacity;
    }

    #getLinkedList(bucket) {
        // Obtenemos el linkedlink del bucket
        return this.#buckets[bucket];
    }

    set(key, value) {
        let bucket = this.#getBucket(key);
        let maxCapacity = Math.floor(this.#capacity * this.#loadFactor);
        if (this.length() === maxCapacity) {
            this.#resizeBuckets(this.#capacity + 16);
        }
        if (this.#buckets[bucket]) {
           // Si el bucket está ocupado
          // Si el bucket contiene la misma llave la actualizamos
            let localLinkedList = this.#getLinkedList(bucket);
            /////////////////
            for (let x = 0; x < localLinkedList.size();x++) {
                let node = localLinkedList.at(x);

                if (Array.isArray(node)) {
                    if (node[0] === key) {
                        // Actualizamos el valor del nodo existente
                         this.#buckets[bucket].replaceAt(x, [key, value])
                    }  else {
                    // si hay colisión
                        this.#buckets[bucket].append([key, value]);
                    }
                }

            }
            /////////////////

        } else  {
            // Si el bucket esta  vacío
            let linkedList = new LinkedList();
            this.#buckets[bucket] = linkedList.append([key, value]);
        }
        // console.log(this.#buckets);
        return this.#buckets[bucket];
    }
    get(key) {
        let bucket = this.#getBucket(key);
        let localLinkedList = this.#getLinkedList(bucket);
        if (!localLinkedList) return undefined;

        for (let x = 0; x < localLinkedList.size();x++) {
            let node = localLinkedList.at(x);
            if (Array.isArray(node)) {
                if (node[0] === key) {
                    // Devolvemos el valor
                    return node[1];
                }
            }
        }
          // si no hay valor
          return undefined;

    }

    has(key) {
        let bucket = this.#getBucket(key);
        let localLinkedList = this.#getLinkedList(bucket);
        if (!localLinkedList) return false;
        // Buscamos la llave en el linkedList
        for (let x = 0; x < localLinkedList.size();x++) {
            let node = localLinkedList.at(x);
            if (Array.isArray(node)) {
                if (node[0] === key) {
                    // Devolvemos el valor
                    return true;
                }
            }
        }

        // Si no se encuentra la llave
        return false;
    }

    remove(key) {
        if(!key) return false;
        if(this.has(key)) {
            let bucket = this.#getBucket(key);
            let localLinkedList = this.#getLinkedList(bucket);
            let value = this.get(key);
            let index = localLinkedList.findIndex([key, value])
            this.#buckets[bucket]  = localLinkedList.removeAt(index);
            return true;
        } else {
            return false;
        }

    }

    length() {
        let size = 0;
        let cap = this.#buckets.length;
        for (let x = 0; x < cap; x++) {
            let localLinkedList = this.#getLinkedList(x);
            size += localLinkedList ? localLinkedList.size(): 0;
        }
        return size;
    }

    clear() {
        // let cleanArr = new Array(this.#buckets.length);
        // cleanArr.fill(null);
        // this.#buckets = cleanArr;
        this.#buckets.fill(null);
    }

    #resizeBuckets(newCapacity) {
        let newBuckets = new Array(newCapacity);
        newBuckets.fill(null);
        let cap = this.#buckets.length;
        for (let x = 0; x < cap; x++) {
            let localLinkedList = this.#getLinkedList(x);
            newBuckets[x] = localLinkedList;
        }
        this.#capacity = newCapacity;
        this.#buckets = newBuckets;
        return this.#buckets;

    }

    keys() {
        let arrayKeys = [];
        let cap = this.#buckets.length;
        for (let x = 0; x < cap; x++) {
            let localLinkedList = this.#getLinkedList(x);
            if (localLinkedList) {
                for (let x = 0; x < localLinkedList.size();x++) {
                    let node = localLinkedList.at(x);
                    if (Array.isArray(node)) {
                        arrayKeys.push(node[0]);

                    }
                }

                }

            }
        return arrayKeys;
        }
    values() {
        let arrayValues = [];
        let cap = this.#buckets.length;
        for (let x = 0; x < cap; x++) {
            let localLinkedList = this.#getLinkedList(x);
            if (localLinkedList) {
                for (let x = 0; x < localLinkedList.size();x++) {
                    let node = localLinkedList.at(x);
                    if (Array.isArray(node)) {
                        arrayValues.push(node[1]);

                    }
                }

                }

            }
        return arrayValues;
        }

    entries() {
        let array = [];
        let cap = this.#buckets.length;
        for (let x = 0; x < cap; x++) {
            let localLinkedList = this.#getLinkedList(x);
            if (localLinkedList) {
                for (let x = 0; x < localLinkedList.size();x++) {
                    let node = localLinkedList.at(x);
                    if (Array.isArray(node)) {
                        array.push(node);

                    }
                }

                }

            }
        return array;
        }
}
