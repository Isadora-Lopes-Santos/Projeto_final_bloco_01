import leia = require ("readline-sync")
import { ProdutoFruta } from "./src/model/ProdutoFruta"

export function main() {

    let produto: ProdutoFruta = new ProdutoFruta (1, "banana", 5, "Fruta")
    produto.visualizar()
    let opcao: number

    while (true) {

        console.log("**************************************************************")
        console.log("                                                              ")
        console.log("                  Hortifruti - Naturebes                      ")
        console.log("                                                              ")
        console.log("**************************************************************")
        console.log("                                                              ")
        console.log("            1 - Ver produtos                                  ")
        console.log("            2 - Adicionar produto a cestinha                  ")
        console.log("            3 - Ver cestinha                                  ")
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
                console.log("\n\nVer produtos\n\n")

                break
            case 2:
                console.log("\n\nAdicionar produto a cestinha\n\n")

                break
            case 3:
                console.log("\n\nVer cestinha\n\n")

                break
            case 4:
                console.log("\n\nExcluir produto da cesta\n\n")

                break
            default:
                console.log("\nOpção Inválida!\n")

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