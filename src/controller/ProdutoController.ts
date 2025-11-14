import { Produto } from "../model/Produto";
import { ProdutoFruta } from "../model/ProdutoFruta";
import { IProdutoRepository } from "../repository/IProdutoRepository";
import { colors } from "../util/Colors";


export class ProdutoController implements IProdutoRepository {

    private ListaProdutos: Array<Produto> = new Array<Produto>()

    adicionar(produto: Produto): void {
        this.ListaProdutos.push(produto)
        console.log(colors.fg.green, "\nProduto adicionado com sucesso!✅", colors.reset)
    }    
    
    listarTodos(): void {
        for (let produto of this.ListaProdutos) {
            produto.visualizar()
        }
    }

    verificar(): void {
        console.log(colors.fg.green, "\nFrutas cadastradas: ", colors.reset)
        
        if (this.ListaProdutos.length === 0) {
            console.log(colors.fg.redstrong, "\nNenhuma fruta cadastrada!🤷\n", colors.reset)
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
            console.log(colors.fg.redstrong,`\n${nome}: produto removido!❌\n`)
        } else {
            console.log(colors.fg.whitestrong,`\n${nome}: não foi encontrado...🤔\n`, colors.reset)
        }
    }
}