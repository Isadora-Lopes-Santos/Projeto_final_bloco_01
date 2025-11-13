export abstract class Produto {

    private _id: number
    private _nome: string
    private _preco: number


    constructor(id: number, nome: string, preco: number) {
        this._id = id
        this._nome = nome
        this._preco = preco
    }

    public get id() {
        return this._id
    }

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

        console.log("id: " + this._id)
        console.log("nome: " + this._nome)
        console.log("preço: " + this._preco)
    }
}