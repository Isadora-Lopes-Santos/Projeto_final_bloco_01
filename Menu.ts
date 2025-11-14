import leia = require("readline-sync");
import { ProdutoFruta } from "./src/model/ProdutoFruta"
import { ProdutoController } from "./src/controller/ProdutoController"

export function main() {

    const produtos: ProdutoController = new ProdutoController()

    let opcao

    while (true) {

        console.log("**************************************************************")
        console.log("                                                              ")
        console.log("                  Hortifruti - Naturebes                      ")
        console.log("                                                              ")
        console.log("**************************************************************")
        console.log("                                                              ")
        console.log("            1 - Adicionar produto a cestinha                  ")
        console.log("            2 - Verificar cestinha                            ")
        console.log("            3 - Listar produtos                               ")
        console.log("            4 - Excluir produto da cesta                      ")
        console.log("            5 - Sair                                          ")
        console.log("                                                              ")
        console.log("**************************************************************")
        console.log("                                                              ")

        console.log("Entre com a opção desejada: ")
        opcao = leia.questionInt("")

        if (opcao == 5) {
            console.log("\nHortifruti - Naturebes")
            sobre()
            process.exit(0)
        }

        switch (opcao) {
            case 1:

                const nome = leia.question("Nome do produto: ")
                const preco = Number(leia.question("Preço: "))
                const categoria = leia.question("Tipo (fruta, legume, verdura...): ")

                // cria um produto (ajuste para seu modelo real)
                const novoProduto = new ProdutoFruta("Banana", 5, "Fruta")

                produtos.adicionar(novoProduto)

                leia.question("\n>>> Pressione ENTER para continuar <<<<")
                break

            case 2:
                console.log("\n\nVerificar cestinha\n\n")

                produtos.verificar()

                leia.question("\n>>> Pressione ENTER para continuar <<<<")
                break

            case 3:
                console.log("\n\nListar produtos\n\n")
                
                produtos.listarTodos()

                leia.question("\n>>> Pressione ENTER para continuar <<<<")
                break

            case 4:
                console.log("\n\nExcluir produto da cesta\n\n")

                const nomeExcluir = leia.question("Digite o nome do produto: ")

                produtos.excluir(nomeExcluir)

                leia.question("\n>>> Pressione ENTER para continuar <<<<")
                break

            default:
                console.log("\nOpção Inválida!\n")
                
                leia.question("\n>>> Pressione ENTER para continuar <<<<")
                break
        }
    }

}

export function sobre(): void {
    console.log("\n*************************************************************")
    console.log("Projeto Desenvolvido por: Isadora Lopes")
    console.log("Generation Brasil - isadoral@genstudents.org")
    console.log("https://github.com/Isadora-Lopes-Santos/Projeto_final_bloco_01")
    console.log("\n**************************************************************")
}

main()