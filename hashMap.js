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

    set(key, value) {
        let bucket = this.#hash(key) % this.#capacity;
        // console.log(bucket);
        if (this.#buckets[bucket]) {
           // Si el bucket está ocupado
          // Si el bucket contiene la misma llave la actualizamos
            let localLinkedList = this.#buckets[bucket];
            for (let x = 0; x < localLinkedList.size();x++) {
                let node = localLinkedList.at(x);
                if (node[0] === key) {
                    // Actualizamos el valor del nodo existente
                   //  let newLocalLinkedList = localLinkedList.removeAt(x);
                   // this.#buckets[bucket] = newLocalLinkedList.insertAt(x,[key, value]);
                    this.#buckets[bucket] = localLinkedList.replaceAt(x, [key, value])
                }
                else {
                  // si hay colisión
                    this.#buckets[bucket].append([key, value]);
                }

            }

        } else  {
            // Si el bucket esta  vacío
            let linkedList = new LinkedList();
            this.#buckets[bucket] = linkedList.append([key, value]);
        }

        return this.#buckets[bucket];
    }

}
