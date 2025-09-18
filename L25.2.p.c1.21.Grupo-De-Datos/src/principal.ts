import Cl_grupo from "./Cl_grupo.js";
import Cl_gruposGeneral from "./Cl_gruposGeneral.js";

const grupo1: Cl_grupo = new Cl_grupo("A", 10, 5);
const grupo2: Cl_grupo = new Cl_grupo("B", 4, 8);
const grupo3: Cl_grupo = new Cl_grupo("C", 2, 6);
const grupo4: Cl_grupo = new Cl_grupo("D", 3, 9);
const grupo5: Cl_grupo = new Cl_grupo("E", 1, 5);

const gruposGeneral: Cl_gruposGeneral = new Cl_gruposGeneral();

gruposGeneral.procesarGrupo(grupo1);
gruposGeneral.procesarGrupo(grupo2);
gruposGeneral.procesarGrupo(grupo3);
gruposGeneral.procesarGrupo(grupo4);
gruposGeneral.procesarGrupo(grupo5);

console.log(
  `El grupo ${grupo1.codigo} tiene un promedio de: ${grupo1.promedioD3().toFixed(2)}`
);
console.log(
  `El grupo ${grupo2.codigo} tiene un promedio de: ${grupo2.promedioD3().toFixed(2)}`
);
console.log(
  `El grupo ${grupo3.codigo} tiene un promedio de: ${grupo3.promedioD3().toFixed(2)}`
);
console.log(
  `El grupo ${grupo4.codigo} tiene un promedio de: ${grupo4.promedioD3().toFixed(2)}`
);
console.log(
  `El grupo ${grupo5.codigo} tiene un promedio de: ${grupo5.promedioD3().toFixed(2)}`
);
console.log(
  `El grupo con el mayor promedio es el: ${gruposGeneral.grupoMayorPromedio()}`
);

let salida: HTMLElement | null = document.getElementById("salida");

if (salida != null) {
  salida.innerHTML = `
    El grupo ${grupo1.codigo} tiene un promedio de ${grupo1.promedioD3().toFixed(2)} <br>
    El grupo ${grupo2.codigo} tiene un promedio de ${grupo2.promedioD3().toFixed(2)} <br>
    El grupo ${grupo3.codigo} tiene un promedio de ${grupo3.promedioD3().toFixed(2)} <br>
    El grupo ${grupo4.codigo} tiene un promedio de ${grupo4.promedioD3().toFixed(2)} <br>
    El grupo ${grupo5.codigo} tiene un promedio de ${grupo5.promedioD3().toFixed(2)} <br><br>
    El grupo con el mayor promedio es el: ${gruposGeneral.grupoMayorPromedio()}`;
} 
else console.error("No se encuentra el elemento con id 'salida'");
