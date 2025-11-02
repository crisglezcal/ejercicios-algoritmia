// ================================================ EJERCICIOS DE NIVEL BÁSICO ================================================

// 1. Suma de dos números: Escribe una función que tome dos números como parámetros y devuelva su suma.

function sumar(a, b) {
    return a + b;
}

// 2. Número par o impar: Escribe una función que verifique si un número es par o impar.

function esParOImpar(num) {
    if (num % 2 === 0) {
        return "El número es par";
    } else {
        return "El número es impar";
    }
}

// 3. Máximo de tres números: Escribe una función que encuentre el mayor de tres números.

function maxDeTres(a, b, c) {
    return Math.max(a, b, c);
}

// 4. Invertir cadena: Escribe una función que tome una cadena como entrada y devuelva la cadena invertida.

function invertirCadena(string) {
    return string.split('').reverse().join('');
}

// 5. Calcular factorial: Escribe una función que calcule el factorial de un número dado.

function factorial(n) {
    if (n === 0 || n === 1) {
        return 1;
    } else {
        return n * factorial(n - 1);
    }
}

// 6. Comprobar si una palabra es un palíndromo: Verifica si una cadena es un palíndromo (se lee igual de adelante hacia atrás).

function esPalindromo(string) {
    const reversed = string.split('').reverse().join('');
    return string === reversed;
}   

// 7. Contar vocales en una cadena: Escribe una función que cuente cuántas vocales hay en una cadena.

function contarVocales(str) {
    const vocales = str.match(/[aeiouáéíóú]/gi);
    return vocales ? vocales.length : 0;
}

// 8. Encontrar el número más grande en un array: Dado un array de números, encuentra y devuelve el número más grande.

function encontrarMaximo(arr) {
    return Math.max(...arr);
}

// 9. Ordenar un array de números: Escribe una función que ordene un array de números en orden ascendente.

function ordenarArray(arr) {
    return arr.sort((a, b) => a - b);
}   

// 10. Sumar todos los números de un array: Escribe una función que tome un array de números y devuelva la suma de todos sus elementos.

function sumarArray(arr) {
    return arr.reduce((acc, curr) => acc + curr, 0);
}

// 11. Eliminar duplicados en un array: Escribe una función que elimine los valores duplicados en un array.

function eliminarDuplicados(arr) {
    return [...new Set(arr)];
}

// 12. Generar una lista de números del 1 al n: Escribe una función que genere una lista de números del 1 al número n especificado.

function generarLista(n) {
    const lista = [];
    for (let i = 1; i <= n; i++) {
        lista.push(i);
    }   
    return lista;
}

// 13. Encontrar el número más pequeño en un array: Dado un array de números, encuentra y devuelve el número más pequeño.

function encontrarMinimo(arr) {
    return Math.min(...arr);
}

// 14. Multiplicar todos los números de un array: Escribe una función que multiplique todos los números de un array y devuelva el producto total.

function multiplicarArray(arr) {
    return arr.reduce((acc, curr) => acc * curr, 1);
}

// 15. Convertir una cadena a mayúsculas: Escribe una función que tome una cadena y la convierta completamente a mayúsculas.

function convertirAMayusculas(str) {
    return str.toUpperCase();
}

// 16. Reemplazar espacios por guiones en una cadena: Escribe una función que reemplace todos los espacios en una cadena con guiones.

function reemplazarEspacios(str) {
    return str.split(' ').join('-');
}

// 17. Calcular la media de los números en un array: Dado un array de números, calcula y devuelve su media.

function calcularMedia(arr) {
    const suma = arr.reduce((acc, curr) => acc + curr, 0);
    return suma / arr.length;
}

// 18. Generar números aleatorios en un rango: Escribe una función que genere un número aleatorio dentro de un rango dado (min y max).

function generarNumeroAleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// 19. Contar palabras en una cadena: Escribe una función que cuente cuántas palabras hay en una cadena.

function contarPalabras(str) {
    const palabras = str.trim().split(' ');
    return palabras.length;
}

// 20. Comprobar si todos los elementos de un array son iguales: Dado un array, verifica si todos sus elementos son iguales o no.

function sonTodosIguales(arr) {
    const primerElemento = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] !== primerElemento) {
            return false;
        }
    }
    return true;
} 