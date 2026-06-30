const binarySearch = require('../src/algorithms/binarySearch');

describe("Contract Testing - Binary Search", () => {

    it("[CONTRACT] debe cumplir precondiciones y postcondiciones", () => {

        const arr = [1, 3, 5, 7, 9];
        const target = 5;

        // PRECONDICIÓN: arreglo ordenado
        for (let i = 1; i < arr.length; i++) {
            expect(arr[i] >= arr[i - 1]).toBeTrue();
        }

        const result = binarySearch(arr, target);

        // POSTCONDICIÓN
        expect(result).not.toBe(-1);
        expect(arr[result]).toBe(target);

        // 🔥 MENSAJE PERSONALIZADO
        console.log("✓ Contract Testing ejecutado correctamente");
    });

    it("[CONTRACT] debe retornar -1 si no existe el elemento", () => {

        const arr = [1, 3, 5, 7, 9];
        const target = 4;

        const result = binarySearch(arr, target);

        expect(result).toBe(-1);

        console.log("✓ Contract negative case ejecutado correctamente");
    });

});