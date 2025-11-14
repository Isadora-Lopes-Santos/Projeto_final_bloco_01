import { Produto } from "../model/Produto";
import { ProdutoFruta } from "../model/ProdutoFruta";
import { IProdutoRepository } from "../repository/IProdutoRepository";


export class ProdutoController implements IProdutoRepository {

    private ListaProdutos: Array<Produto> = new Array<Produto>()

    listarTodos(): void {
        for (let produto of this.ListaProdutos) {
            produto.visualizar()
        }
    }

    adicionar(produto: Produto): void {
        this.ListaProdutos.push(produto)
        console.log("\nProduto adicionado com sucesso!")
    }

    verificar(): void {
        console.log("\nFrutas cadastradas:")
        
        if (this.ListaProdutos.length === 0) {
            console.log("Nenhuma fruta cadastrada\n")
            return
        }
        this.ListaProdutos.forEach(p => console.log("- " + p.nome))
        console.log("")
    }

    excluir(nome: string): void {
        const tamanhoAntes = this.ListaProdutos.length

        this.ListaProdutos = this.ListaProdutos.filter(
            produto => produto.nome.toLowerCase() !== nome.toLowerCase()
        )

        if (this.ListaProdutos.length < tamanhoAntes) {
            console.log(`\n${nome} foi removido!\n`)
        } else {
            console.log(`\n${nome} não foi encontrado.\n`)
        }
    }
}