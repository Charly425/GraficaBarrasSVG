let svg = null;
let m = 22; /* Número de valores a representar */
let n = 42; /* Valor máximo a representar */

const width = 1000; 
const height = 700; 
const ancho = 25; 
const head = 15;
const pad = 200;
const escala = Math.round((width-(pad*2))/n); /** Math.round -> Redondea hacia arriba o hacia abajo según sea el caso */

let empty = m > 0 ? (height - (m * ancho)) / m : 0; /* Evalua si m es mayor a 0 (para evitar que se divida entre cero), 
si es el caso asigna el resultado de la fórmula; en su defecto, asigna 0 a la variable */


let emptySafe = Math.max(0, empty); /* Define un valor máximo (en este caso mínimo) para una variable.
Particularmente en este caso, es posible que el espacio sea insuficiente, lo que arrojaria un valor de 'empty' negativo */

function initialize(){
    svg = d3
        .select("#contenedor")
        .append("svg")
        .attr("width", 1000)
        .attr("height", 800);
    
    const barras = [
        { //1
            valor: 21,
            height: ancho,
            fill: "#0d7fca",
            stroke: "#152647"
        },
        { //2
            valor: 19,
            height: ancho,
            fill: "#0d7fca",
            stroke: "#152647"
        },
        { //3
            valor: 24,
            height: ancho,
            fill: "#0d7fca",
            stroke: "#152647"
        },
        { //4
            valor: 20,
            height: ancho,
            fill: "#0d7fca",
            stroke: "#152647"
        },
        { //5
            valor: 21,
            height: ancho,
            fill: "#0d7fca",
            stroke: "#152647"
        },
        { //6
            valor: 22,
            height: ancho,
            fill: "#0d7fca",
            stroke: "#152647"
        },
        { //7
            valor: 20,
            height: ancho,
            fill: "#0d7fca",
            stroke: "#152647"
        },
        { //8
            valor: 19,
            height: ancho,
            fill: "#0d7fca",
            stroke: "#152647"
        },
        { //9
            valor: 20,
            height: ancho,
            fill: "#0d7fca",
            stroke: "#152647"
        },
        { //10
            valor: 22,
            height: ancho,
            fill: "#0d7fca",
            stroke: "#152647"
        },
        { //11
            valor: 19,
            height: ancho,
            fill: "#0d7fca",
            stroke: "#152647"
        },
        { //12
            valor: 21,
            height: ancho,
            fill: "#0d7fca",
            stroke: "#152647"
        },
        { //13
            valor: 28,
            height: ancho,
            fill: "#0d7fca",
            stroke: "#152647"
        },
        { //14
            valor: 19,
            height: ancho,
            fill: "#0d7fca",
            stroke: "#152647"
        },
        { //15
            valor: 22,
            height: ancho,
            fill: "#0d7fca",
            stroke: "#152647"
        },
        { //16
            valor: 21,
            height: ancho,
            fill: "#0d7fca",
            stroke: "#152647"
        },
        { //17
            valor: 24,
            height: ancho,
            fill: "#0d7fca",
            stroke: "#152647"
        },
        { //18
            valor: 21,
            height: ancho,
            fill: "#0d7fca",
            stroke: "#152647"
        },
        { //19
            valor: 42,
            height: ancho,
            fill: "#0d7fca",
            stroke: "#152647"
        },
        { //20
            valor: 17,
            height: ancho,
            fill: "#0d7fca",
            stroke: "#152647"
        },
        { //21
            valor: 20,
            height: ancho,
            fill: "#0d7fca",
            stroke: "#152647"
        },
        { //22
            valor: 25,
            height: ancho,
            fill: "#0d7fca",
            stroke: "#152647"
        },
    ]

    const marcas = [
        {},{},{},{},{},{}
    ]   

    svg 
        .append("polyline")
        .attr("points", `${pad},0 ${pad},${height} ${width-50},${height}`)
        .attr("fill", "Transparent")
        .attr("stroke", "black")
        .attr("stroke-width", "3");

    definirEjes();
        
    for (const [indice, obj] of marcas.entries()) {
        dibujarMarca(indice, obj)
    }
    for (const [indice, obj] of marcas.entries()) {
        dibujarEtiMar(indice, obj)
    }
    for (const [indice, obj] of barras.entries()) {
        dibujarEtiqueta(indice, obj, barras.length);
    }
    for (const [indice, obj] of barras.entries()) {
        dibujarEdad(indice, obj, barras.length);
    }
    for (const [indice, obj] of barras.entries()) {
        dibujarBarra(indice, obj);
    }
}

function dibujarBarra(i, obj){
    svg 
        .append("rect")
        .attr("height", obj.height)
        .attr("width", obj.valor*escala)
        .attr("x", 205)
        .attr("y", (i * (ancho + emptySafe)))
        .attr("fill", obj.fill)
        .attr("stroke", obj.stroke)
        .attr("stroke-width", "2");
}
function dibujarMarca(i, obj){
    svg 
        .append("polyline")
        .attr("points", `${pad+(i*(escala*10))},${height} ${pad+(i*(escala*10))},15`)
        .attr("stroke", "#566861cb")
        .attr("stroke-width", "2")
}
function dibujarEtiMar(i, obj){
    svg 
        .append("text")
        .attr("x", `${pad+(i*(escala*10))}`)
        .attr("y", `${height+35}`)
        .attr("fill", "black")           
        .attr("font-family", "Arial")    
        .attr("font-size", "18px")
        .attr("font-weight", "20")
        .text(10*i);
}
function dibujarEtiqueta(i, obj, n){
    let ex = (pad-32); 
    if (i < 9) {
        ex = Math.round(width/5.55)
    }
    svg 
        .append("text")
        .attr("x", ex)
        .attr("y", (height * (1 + 2 * i)) / (2 * n))
        .attr("fill", "black")           
        .attr("font-family", "Arial")    
        .attr("font-size", "20px")
        .text(i+1);
}
function dibujarEdad(i, obj, n){
    svg 
        .append("text")
        .attr("x", (obj.valor*escala)+(pad+ancho))
        .attr("y", (height * (1 + 2 * i)) / (2 * n))
        .attr("fill", "#00681f")           
        .attr("font-family", "Arial")    
        .attr("font-size", "15px")
        .attr("font-weight", 900)
        .text(obj.valor);
}
function definirEjes(){
    svg
        .append("text")
        .attr("x", `${pad/20}`)
        .attr("y", `${(height/2)-(width/55)}`)
        .attr("font-family", "Arial")    
        .attr("font-size", "22px")
        .attr("font-weight", "20")
        .attr("font-weight", 900)
        .text("Alumnos");

    svg
        .append("text")
        .attr("x", `${(width/2)+20}`)
        .attr("y", `${height+80}`)
        .attr("font-family", "Arial")    
        .attr("font-size", "22px")
        .attr("font-weight", "20")
        .attr("font-weight", 900)
        .text("Edades");

}

initialize();