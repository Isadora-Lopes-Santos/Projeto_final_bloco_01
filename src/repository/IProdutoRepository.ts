import { Produto } from "../model/Produto";

export interface IProdutoRepository {

	// CRUD do Produto
	listarTodos(): void
	adicionar(produto: Produto): void
	verificar(produto: Produto): void
	excluir(nome: string): void
}