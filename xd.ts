
// 24
const terminaConCom = (texto: string): boolean => texto.endsWith(".com");
console.log("24:", terminaConCom("oke.com"));

// 25
function convertirMayusculas(texto: string): string {
  return texto.toUpperCase();
}
console.log("25:", convertirMayusculas("holi"));

// 26
const convertirMinusculas = (texto: string): string => texto.toLowerCase();
console.log("26:", convertirMinusculas("HOLE"));

// 27
function eliminarEspacios(texto: string): string {
  return texto.trim();
}
console.log("27:", eliminarEspacios("holi me llamo miranda blanco y me gusta hello kitty"));

// 28
const repetirPalabra = (palabra: string): string => palabra.repeat(3);
console.log("28:", repetirPalabra("eco "));


// 30
const dividirFrase = (texto: string): string[] => texto.split(" ");
console.log("30:", dividirFrase("holi claudia como esta"));

// 31
function primeros5(texto: string): string {
  return texto.substring(0, 5);
}
console.log("31:", primeros5("programacion"));

// 32
const ultimos4 = (texto: string): string => texto.slice(-4);
console.log("32:", ultimos4("JavaScript"));

// 33
function posicionPalabra(texto: string, palabra: string): number {
  return texto.indexOf(palabra);
}
console.log("33:", posicionPalabra("holi me gusta la papaya", "gusta"));


// 41
function numeroMayor(...nums: number[]): number {
  return Math.max(...nums);
}
console.log("41:", numeroMayor(13, 50, 22));

// 42
const numeroMenor = (...nums: number[]): number => Math.min(...nums);
console.log("42:", numeroMenor(15, 25, 30));

// 43
function redondear(num: number): number {
  return Math.round(num);
}
console.log("43:", redondear(7.6));


// 46
const numeroAleatorio = (): number => Math.random();
console.log("46:", numeroAleatorio());

// 47
function raizCuadrada(num: number): number {
  return Math.sqrt(num);
}
console.log("47:", raizCuadrada(49));

// 48
const elevarNumero = (base: number, exp: number): number => Math.pow(base, exp);
console.log("48:", elevarNumero(5, 3));

// 49
function valorAbsoluto(num: number): number {
  return Math.abs(num);
}
console.log("49:", valorAbsoluto(-13));

// 50
const mostrar2Decimales = (num: number): string => num.toFixed(2);
console.log("50:", mostrar2Decimales(13.14159));

// 51
function noEsNumero(valor: any): boolean {
  return isNaN(valor);
}
console.log("51:", noEsNumero("holi"));

// 52
const convertirEntero = (texto: string): number => parseInt(texto);
console.log("52:", convertirEntero("133.85"));

// 53
function convertirDecimal(texto: string): number {
  return parseFloat(texto);
}
console.log("53:", convertirDecimal("123.45"));

// 54
const esEntero = (num: number): boolean => Number.isInteger(num);
console.log("54:", esEntero(13.5));

// 55
function truncarNumero(num: number): number {
  return Math.trunc(num);
}
console.log("55:", truncarNumero(13.75));


// 67
const existePropiedad = (prop: string, obj: object): boolean => prop in obj;
console.log("67:", existePropiedad("m", {m:1}));


// 86
function fechaActual(): Date {
  return new Date();
}
console.log("86:", fechaActual());

// 87
const anioActual = (): number => new Date().getFullYear();
console.log("87:", anioActual());

// 88
function mesActual(): number {
  return new Date().getMonth()+1;
}
console.log("88:", mesActual());

// 89
const diaSemana = (): number => new Date().getDay();
console.log("89:", diaSemana());

// 90
function fechaFormateada(): string {
  return new Date().toLocaleDateString();
}
console.log("90:", fechaFormateada());

// 91
const cambiarAnio = (fecha: Date, anio: number): Date => { fecha.setFullYear(anio); return fecha; };
console.log("91:", cambiarAnio(new Date(), 2030));


// 97
const tipoDato = (valor: any): string => typeof valor;
console.log("97:", tipoDato(123));

// 98
function esInstancia(valor: any, clase: any): boolean {
  return valor instanceof clase;
}
console.log("98:", esInstancia([], Array));

// 99
const ejecutarConTry = (): void => {
  try { throw new Error("Error!"); } catch(e) { console.log("99:", e); }
};
ejecutarConTry();

// 100
function lanzarError(): never {
  throw new Error("100: error personalizado");
}
try {
  lanzarError();
} catch(e) {
  console.log("100:", e);
}
