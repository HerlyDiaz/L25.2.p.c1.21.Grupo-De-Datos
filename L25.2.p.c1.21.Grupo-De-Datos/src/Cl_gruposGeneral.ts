import Cl_grupo from "./Cl_grupo.js";

export default class Cl_gruposGeneral{
    private mayorPromedio: number = 0;
    private auxGrupoMayorPromedio: string= " ";

    constructor() {
    }

    procesarGrupo(grupo:Cl_grupo) {

        if(grupo.promedioD3() > this.mayorPromedio) {
            this.mayorPromedio = grupo.promedioD3();
            this.auxGrupoMayorPromedio = grupo.codigo;
        }
    }

    grupoMayorPromedio(): string{
        return this.auxGrupoMayorPromedio;
    }
}