//Este es un comentario en JavaScript

//Tipos de datos

//Number: enteros y decimales 
let edad = 24;
let precio = 199.99;

console.log("Number:");
console.log (edad);
console.log(precio);
console.log(typeof edad);
console.log(typeof precio);

// string (texto)
let nombre = 'ana';
let saludo = 'Hola mundo';

console.log("string:")
console.log(nombre);
console.log(saludo);
console.log(typeof nombre)

//Boolean 
let EsMayorDeEdad = true;
let tienePermiso = false;
console.log('Tipo de dato Boolean:');
console.log(EsMayorDeEdad);
console.log(tienePermiso);
console.log(typeof EsMayorDeEdad);

//undefined 
let telefono;
console.log("Tipo de dato undefined:");
console.log(telefono)
console.log(typeof telefono)

//NUll
console.log('Tipo de dato Null:')
let direccion = null;
console.log(direccion);
console.log(typeof direccion);
// sale object porque es un error historico que no se corrigio

//object 
let persona = {
    nombre: 'Diego',
    edad: '22',
    ciudad: 'CDMX',
};

console.log('Tipo de dato Object:');
console.log(typeof persona);
console.log(persona);

//symbol (identificador unico)
let id = Symbol ('id');
console.log('Tipo de dato symbol:');
console.log(id);
console.log(typeof id);

/* Se pone ; al final de cadaa linea de codigo por buenas practicas para evitar errores */ 

let a ='pera';
let fruta = 'Mango'; //Usar nombres descritivos para las variables 