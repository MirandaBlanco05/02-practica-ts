// 24
var terminaConCom = function (texto) { return texto.endsWith(".com"); };
console.log("24:", terminaConCom("oke.com"));
// 25
function convertirMayusculas(texto) {
    return texto.toUpperCase();
}
console.log("25:", convertirMayusculas("holi"));
// 26
var convertirMinusculas = function (texto) { return texto.toLowerCase(); };
console.log("26:", convertirMinusculas("HOLE"));
// 27
function eliminarEspacios(texto) {
    return texto.trim();
}
console.log("27:", eliminarEspacios("holi me llamo miranda blanco y me gusta hello kitty"));
// 28
var repetirPalabra = function (palabra) { return palabra.repeat(3); };
console.log("28:", repetirPalabra("eco "));
// 30
var dividirFrase = function (texto) { return texto.split(" "); };
console.log("30:", dividirFrase("holi claudia como esta"));
// 31
function primeros5(texto) {
    return texto.substring(0, 5);
}
console.log("31:", primeros5("programacion"));
// 32
var ultimos4 = function (texto) { return texto.slice(-4); };
console.log("32:", ultimos4("JavaScript"));
// 33
function posicionPalabra(texto, palabra) {
    return texto.indexOf(palabra);
}
console.log("33:", posicionPalabra("holi me gusta la papaya", "gusta"));
// 41
function numeroMayor() {
    var nums = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        nums[_i] = arguments[_i];
    }
    return Math.max.apply(Math, nums);
}
console.log("41:", numeroMayor(13, 50, 22));
// 42
var numeroMenor = function () {
    var nums = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        nums[_i] = arguments[_i];
    }
    return Math.min.apply(Math, nums);
};
console.log("42:", numeroMenor(15, 25, 30));
// 43
function redondear(num) {
    return Math.round(num);
}
console.log("43:", redondear(7.6));
// 46
var numeroAleatorio = function () { return Math.random(); };
console.log("46:", numeroAleatorio());
// 47
function raizCuadrada(num) {
    return Math.sqrt(num);
}
console.log("47:", raizCuadrada(49));
// 48
var elevarNumero = function (base, exp) { return Math.pow(base, exp); };
console.log("48:", elevarNumero(5, 3));
// 49
function valorAbsoluto(num) {
    return Math.abs(num);
}
console.log("49:", valorAbsoluto(-13));
// 50
var mostrar2Decimales = function (num) { return num.toFixed(2); };
console.log("50:", mostrar2Decimales(13.14159));
// 51
function noEsNumero(valor) {
    return isNaN(valor);
}
console.log("51:", noEsNumero("holi"));
// 52
var convertirEntero = function (texto) { return parseInt(texto); };
console.log("52:", convertirEntero("133.85"));
// 53
function convertirDecimal(texto) {
    return parseFloat(texto);
}
console.log("53:", convertirDecimal("123.45"));
// 54
var esEntero = function (num) { return Number.isInteger(num); };
console.log("54:", esEntero(13.5));
// 55
function truncarNumero(num) {
    return Math.trunc(num);
}
console.log("55:", truncarNumero(13.75));
// 67
var existePropiedad = function (prop, obj) { return prop in obj; };
console.log("67:", existePropiedad("m", { m: 1 }));
// 86
function fechaActual() {
    return new Date();
}
console.log("86:", fechaActual());
// 87
var anioActual = function () { return new Date().getFullYear(); };
console.log("87:", anioActual());
// 88
function mesActual() {
    return new Date().getMonth() + 1;
}
console.log("88:", mesActual());
// 89
var diaSemana = function () { return new Date().getDay(); };
console.log("89:", diaSemana());
// 90
function fechaFormateada() {
    return new Date().toLocaleDateString();
}
console.log("90:", fechaFormateada());
// 91
var cambiarAnio = function (fecha, anio) { fecha.setFullYear(anio); return fecha; };
console.log("91:", cambiarAnio(new Date(), 2030));
// 97
var tipoDato = function (valor) { return typeof valor; };
console.log("97:", tipoDato(123));
// 98
function esInstancia(valor, clase) {
    return valor instanceof clase;
}
console.log("98:", esInstancia([], Array));
// 99
var ejecutarConTry = function () {
    try {
        throw new Error("Error!");
    }
    catch (e) {
        console.log("99:", e);
    }
};
ejecutarConTry();
// 100
function lanzarError() {
    throw new Error("100: error personalizado");
}
try {
    lanzarError();
}
catch (e) {
    console.log("100:", e);
}
