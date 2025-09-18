export default class Cl_grupo {
    private _codigo: string;
    private _d1: number;
    private _d2: number;

    constructor(codigo: string, d1: number, d2: number) {
        this._codigo = codigo;
        this._d1 = d1;
        this._d2 = d2;
    }

    set codigo(codigo: string) {
        this._codigo = codigo;
    }

    get codigo(): string {
        return this._codigo;
    }

    set d1(d1: number) {
        this._d1 = d1;
    }

    get d1(): number {
        return this._d1;
    }

    set d2(d2: number) {
        this._d2 = d2;
    }

    get d2(): number {
        return this._d2;
    }

    promedioD3(): number {
        return (this._d1 + this._d2) / 2;
    }
}