
//Ejercicio prueba 1
/*let numeros = [4,76,2,9,23];

let suma = 0;

for (let i = 0; i < numeros.length; i++) {
    suma += numeros[i];
}

console.log("La suma de los elementos es: " + suma);*/

//Ejercicio Suma
/*let vector = [4,76,2,9,23];
console.log(vector.length);
let suma=0;
for(let i=0;i<vector.length;i++){
    suma = suma + vector[i];
}

let suma2=0;
for(let elemento of vector){
    suma2 += elemento;
}

console.log(suma);
console.log(suma2);*/

//Ejericio Contador de ELementos
let vector = [1,2,1,3,1,2,3,1,1,1,2,3,1]

for (let i = 0; i < vector.length; i++){
    let k = 0;
    for(;k<i; k++){
        if (vector[k] == vector[i]) break;
    }
    if (k<i)continue;

    let c = 0
    for (let j = 0; j < vector.length; j++) if (vector[j] == vector[i]) c++;

    console.log(vector[i]+ "aparece "+c+"veces");
}




