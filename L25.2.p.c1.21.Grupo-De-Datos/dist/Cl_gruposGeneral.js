import Cl_grupo from "./Cl_grupo.js";
export default class Cl_gruposGeneral {
    mayPromedio = 0;
    auxGrupoMayor = " ";
    constructor() { }
    procesarGrupo(grupo) {
        if (grupo.promedioD3() > this.mayPromedio) {
            this.mayPromedio = grupo.promedioD3();
            this.auxGrupoMayor = grupo.codigo;
        }
    }
    mayorPromedio() {
        return this.mayPromedio;
    }
    grupoMayorPromedio() {
        return this.auxGrupoMayor;
    }
}
