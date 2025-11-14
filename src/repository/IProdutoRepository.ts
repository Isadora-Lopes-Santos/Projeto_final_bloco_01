import { Produto } from "../model/Produto";

export interface IProdutoRepository {

	// CRUD do Produto
	adicionar(produto: Produto): void
	listarTodos(): void
	verificar(produto: Produto): void
	excluir(nome: string): void
}