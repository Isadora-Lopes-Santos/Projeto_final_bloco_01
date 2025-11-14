import leia = require("readline-sync");
import { ProdutoFruta } from "./src/model/ProdutoFruta"
import { ProdutoController } from "./src/controller/ProdutoController"
import { colors } from "./src/util/Colors";

export function main() {

    const produtos: ProdutoController = new ProdutoController()

    let opcao

    while (true) {

        console.log(colors.fg.green,
                    "***************************************************************")
        console.log("                                                               ")
        console.log("                  🌿Hortifruti - Naturebes🌱                  ")
        console.log("                                                               ")
        console.log(" ***************************************************************")
        console.log("                                                               ")
        console.log("            1 - Adicionar produto a cestinha🛍️                 ")
        console.log("            2 - Verificar cestinha🔎                           ")
        console.log("            3 - Listar produtos📜                              ")
        console.log("            4 - Excluir produto da cesta❌                     ")
        console.log(colors.fg.red,
                    "           5 - Sair                                            ",colors.reset)
        console.log("                                                               ")
        console.log(colors.fg.green,
                    "***************************************************************",colors.reset)
        console.log("                                                               ")

        console.log("Entre com a opção desejada: ")
        opcao = leia.questionInt("")

        if (opcao == 5) {
            console.log("\nHortifruti - Naturebes")
            sobre()
            process.exit(0)
        }

        switch (opcao) {
            case 1:
                console.log(colors.fg.whitestrong,"\n\nAdicionar produto a cestinha\n\n", colors.reset)
                const nome = leia.question("Nome do produto: ")
                const preco = Number(leia.questionInt("Preco: "))
                const categoria = leia.question("\nCategoria (fruta, legume, verdura...): ")

                // cria um produto (ajuste para seu modelo real)
                const novoProduto = new ProdutoFruta(nome, preco, categoria)

                produtos.adicionar(novoProduto)

                keyPress()
                break

            case 2:
                console.log(colors.fg.whitestrong,"\n\nVerificar cestinha\n\n", colors.reset)

                produtos.verificar()

                keyPress()
                break

            case 3:
                console.log(colors.fg.whitestrong,"\n\nListar produtos\n\n", colors.reset)
                
                produtos.listarTodos()

                keyPress()
                break

            case 4:
                console.log(colors.fg.whitestrong,"\n\nExcluir produto da cesta\n\n", colors.reset)

                const nomeExcluir = leia.question("Digite o nome do produto: ")

                produtos.excluir(nomeExcluir)

                keyPress()
                break

            default:
                console.log(colors.fg.redstrong,"\nOpção Inválida!\n", colors.reset)

                keyPress()
                break
        }
    }

}

export function sobre(): void {
    console.log("\n**************************************************************")
    console.log(colors.fg.cyan,"Projeto Desenvolvido por: Isadora Lopes")
    console.log(" Generation Brasil - isadoral@genstudents.org", colors.reset)
    console.log(colors.fg.bluestrong,"https://github.com/Isadora-Lopes-Santos/Projeto_final_bloco_01", colors.reset)
    console.log("\n***************************************************************")
}

function keyPress(): void {
    console.log(colors.reset, "")
    console.log("\n>>> Pressione ENTER para continuar <<<<")
    leia.prompt()
}


main()