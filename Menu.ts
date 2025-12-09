import leia = require("readline-sync");
import { ProdutoFruta } from "./src/model/ProdutoFruta"
import { ProdutoController } from "./src/controller/ProdutoController"
import { colors } from "./src/util/Colors";
import { ProdutoLegume } from "./src/model/ProdutoLegume";
import { ProdutoVegetal } from "./src/model/ProdutoVegetal";

export function main() {

    const produtos: ProdutoController = new ProdutoController()
    
    let opcao, preco: number
    let nome: string
    const categoriasDisponiveis = ["Fruta", "Legume", "Verdura"];

    let prodFrt: ProdutoFruta = new ProdutoFruta("Maça", 3 , "Fruta");
    produtos.adicionar(prodFrt);

    let prodFrt2: ProdutoFruta = new ProdutoFruta( "Abacaxi", 8, "Fruta");
    produtos.adicionar(prodFrt2);

    let prodLeg: ProdutoLegume = new ProdutoLegume("abobrinha", 10, "Legume");
    produtos.adicionar(prodLeg);

    let prodVrd: ProdutoVegetal = new ProdutoVegetal("Espinafre", 5, "Verdura");
    produtos.adicionar(prodVrd);

    produtos.listarTodos();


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
                console.log(colors.fg.whitestrong, "\n\nAdicionar produto à cestinha!\n\n", colors.reset)
                console.log("\nCategoria (fruta, legume, vegetal): ")

                const categoriasValidas = ["fruta", "legume", "vegetal"]
                let categoria: string = leia.question().toLowerCase()

                if (!categoriasValidas.includes(categoria)) {
                    console.log("Categoria inválida! Escolha entre: fruta, legume ou vegetal.")
                    keyPress()
                    break
                }
                const nome = leia.question("Nome do produto: ")
                const preco = leia.questionFloat("Preco: ")

                let novoProduto: any

                if (categoria === "fruta") {
                    novoProduto = new ProdutoFruta(nome, preco, "Fruta")
                }
                else if (categoria === "legume") {
                    novoProduto = new ProdutoLegume(nome, preco, "Legume")
                }
                else if (categoria === "vegetal") {
                    novoProduto = new ProdutoVegetal(nome, preco, "Vegetal")
                }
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