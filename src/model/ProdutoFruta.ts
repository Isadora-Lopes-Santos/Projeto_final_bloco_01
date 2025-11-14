import { Produto } from "./Produto";

export class ProdutoFruta extends Produto {

    private _categoria: string

    constructor(nome: string, preco: number, categoria: string) {
        super(nome, preco)
        this._categoria = categoria
    }

    // Métodos de acesso
    public get categoria() {
        return this._categoria
    }

    public set categoria(categoria: string) {
        this._categoria = categoria
    }

    public visualizar(): void {
        super.visualizar()
        console.log("Categoria: " + this._categoria)
    }

}