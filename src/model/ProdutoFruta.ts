import { Produto } from "./Produto";

export class ProdutoFruta extends Produto {

    private _categoria: string

    constructor(id: number, nome: string, preco: number, categoria: string) {
        super(id, nome, preco)
        this._categoria = categoria
    }

    // Método 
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