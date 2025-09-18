export default class Cl_grupo {
    _codigo;
    _d1;
    _d2;
    constructor(codigo, d1, d2) {
        this._codigo = codigo;
        this._d1 = d1;
        this._d2 = d2;
    }
    set codigo(codigo) {
        this._codigo = codigo;
    }
    get codigo() {
        return this._codigo;
    }
    set d1(d1) {
        this._d1 = d1;
    }
    get d1() {
        return this._d1;
    }
    set d2(d2) {
        this._d2 = d2;
    }
    get d2() {
        return this._d2;
    }
    promedioD3() {
        return (this._d1 + this._d2) / 2;
    }
}
