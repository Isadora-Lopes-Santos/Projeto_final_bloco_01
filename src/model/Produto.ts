export abstract class Produto {

    private _nome: string
    private _preco: number

    constructor(nome: string, preco: number) {
        this._nome = nome
        this._preco = preco
    }

    // Métodos de acesso
    public get nome() {
        return this._nome
    }

    public set nome(NovoNome: string) {
        this._nome = NovoNome
    }

    public get preco() {
        return this._preco
    }

    public visualizar(): void {

        console.log("Nome: " + this._nome)
        console.log("Preço: " + this._preco)
    }
}